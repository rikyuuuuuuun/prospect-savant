import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateSnapshot } from './validate-snapshot.mjs';
import { validatePublishedTrialData, parseFrozenJson } from './trial-publication.mjs';
import { projectContinuousScores } from './continuous-scores.mjs';
import { combinedConversion } from './e-team-source.mjs';

export const STAFF_SAVANT_URL = 'https://prospect-portal.rikuhirata713.chatgpt.site/savant/';
const scripts = ['data.js', 'event-data.js', 'retention-data.js', 'school-age-data.js', 'trial-data.js'];
const publicFiles = [...scripts, 'snapshot-manifest.json', 'trial-manifest.json', 'robots.txt', '.nojekyll'];

// Only the staff projection gains a round. The canonical six-event source is
// reconciled separately against the member ledger on the next daily capture.
function projectFestival(data, events) {
  const actual = events.grandFesAttendance;
  const fes = actual || (data.asOf <= '2027-01-31' && events.grandFesEntries);
  if (!fes || events.events.some(e=>e.startDate==='2027-01-31' && /グランドフェス|GRAND\s*FES/i.test(e.name))) return;
  const teams = {};
  let n=0,m=0;
  for (const [id,participants,members] of fes.entries) {
    n+=participants; m+=members;
    teams[id]={participants,members,rate:100*participants/members};
  }
  const item={id:'gf-2027',name:'第3回グランドフェス',shortName:'グランドフェス',
    startDate:'2027-01-31',endDate:'2027-01-31',teams,total:{participants:n,members:m,rate:100*n/m},
    basis:actual?'実参加人数':'申込人数',cutoff:fes.asOf,registration:!actual};
  events.events.push(item);
  events.events.sort((a,b)=>b.startDate.localeCompare(a.startDate));
  events.latestEventId=events.events[0].id;
  data.headline.latestEventParticipants=events.events[0].total.participants;
  data.quality.eventCount=events.events.length;
  data.quality.eventRecordCount++;
  data.quality.note='評価対象は第3回グランドフェスを含む'+events.events.length+'件。大会参加者限定練習は除外。';
  const description='平均参加率70％と継続参加率30％で評価します。グランドフェスは大会当日まで申込人数、翌日からキャンセルを除いた実参加人数を使います。継続参加率は対象イベントに参加した人のうち2回以上参加した人の割合です。継続率の対象が不足するチームは参加率のみで評価します。';
  events.note=description;
  const method=data.methodology.find(x=>x.title.startsWith('イベント力'));
  if (method) method.body=description;
}

export async function buildSavantBundle(root) {
  const [snapshot, trial] = await Promise.all([validateSnapshot(root), validatePublishedTrialData(root)]);
  if (!snapshot.ok || !trial.ok) throw Error('Snapshot validation failed before staff bundle generation');
  let html = await readFile(join(root, 'index.html'), 'utf8');
  const readData = async file => parseFrozenJson(await readFile(join(root, file), 'utf8'), file);
  const [data, events, curve, schoolAge, trialData] = await Promise.all(['data.js', 'event-data.js', 'retention-data.js', 'school-age-data.js', 'trial-data.js'].map(readData));
  const projected = projectContinuousScores(data, events, curve.minimumSample || 20, { curve, schoolAge, trial: trialData });
  projectFestival(projected.data,projected.events);
  if (data.eTeam) projected.data.eTeam.combinedConversion = combinedConversion(data);
  const projections = { 'data.js': ['PROSPECT_SAVANT_DATA', projected.data], 'event-data.js': ['PROSPECT_EVENT_HISTORY', projected.events] };
  if (data.eTeam?.metrics) Object.assign(projections, {
    'retention-data.js': ['PROSPECT_RETENTION_CURVE', projected.curve],
    'school-age-data.js': ['PROSPECT_SCHOOL_AGE_RETENTION', projected.schoolAge],
    'trial-data.js': ['PROSPECT_TRIAL_DATA', projected.trial],
  });
  for (const file of scripts) {
    const tag = `<script src="./${file}"></script>`;
    if (html.split(tag).length !== 2) throw Error(`Missing or repeated data script: ${file}`);
    const source = (projections[file]
      ? `window.${projections[file][0]} = Object.freeze(${JSON.stringify(projections[file][1])});`
      : await readFile(join(root, file), 'utf8')).replace(/<\/script/gi, '<\\/script');
    html = html.replace(tag, () => `<script>${source}</script>`);
  }
  if (/<script\b[^>]*\bsrc\s*=/i.test(html)) throw Error('Unexpected external dashboard script');
  if (Buffer.byteLength(html, 'utf8') > 1_800_000) throw Error('Dashboard exceeds staff bundle size limit');
  const manifest = JSON.parse(await readFile(join(root, 'snapshot-manifest.json'), 'utf8'));
  return { schemaVersion: 1, snapshotId: manifest.snapshotId, asOf: manifest.asOf, html, sha256: createHash('sha256').update(html).digest('hex') };
}

export function staffRedirectHtml() {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer"><title>Prospect Savant</title><script>location.replace(${JSON.stringify(STAFF_SAVANT_URL)}+location.hash);</script><noscript><meta http-equiv="refresh" content="0;url=${STAFF_SAVANT_URL}"></noscript><style>body{font-family:system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f6f9;color:#142235}main{padding:2rem}a{color:#173957}</style></head><body><main><h1>Prospect Savant</h1><p>サバントへ移動しています。</p><a href="${STAFF_SAVANT_URL}">サバントを開く</a></main></body></html>`;
}

export async function stageStaffPages(root, output) {
  if (resolve(root) === resolve(output)) throw Error('Use a separate Pages staging directory');
  const bundle = await buildSavantBundle(root);
  await mkdir(output, { recursive: true });
  await writeFile(join(output, 'index.html'), staffRedirectHtml());
  await writeFile(join(output, 'savant-bundle.json'), JSON.stringify(bundle));
  for (const file of publicFiles) await copyFile(join(root, file), join(output, file));
  return bundle;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  stageStaffPages(resolve(process.argv[2] || '.'), resolve(process.argv[3] || '_site'))
    .then(bundle => console.log(`Staff Pages staged: ${bundle.snapshotId}`))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
