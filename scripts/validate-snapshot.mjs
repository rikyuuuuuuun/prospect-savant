import { validateWithdrawalHistory } from './withdrawal-history.mjs';
import { validateMemberComposition } from './member-composition.mjs';
import { validatePublishedETeam } from './e-team-source.mjs';
import { validateRetentionAvailability } from './retention-availability.mjs';
import { validateAdmissionHistory } from './admission-history.mjs';
import { validateAcquisitionHistory } from './acquisition-history.mjs';
import { validateAnnualConversion } from './annual-conversion-source.mjs';
import { validateTrialConversionHistory } from './trial-conversion-history.mjs';
import { percentileScore } from './metric-retention-evidence.mjs';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { reconciledNoticeBaseline, validateAdmissions } from './admission-notices.mjs';
import { MEMBER_DELTA_DEFINITION, assertMemberMonthlyState } from './member-monthly-change.mjs';

const REQUIRED_FILES = [
  'data.js',
  'event-data.js',
  'retention-data.js',
  'school-age-data.js',
];

const PRIVATE_PATTERNS = [
  [/https:\/\/(?:docs|drive)\.google\.com/i, 'Google Workspace URL'],
  [/https:\/\/script\.google\.com/i, 'Apps Script URL'],
  [/\.workers\.dev\b/i, 'Worker URL'],
  [/\bAKfycb[\w-]+/i, 'Apps Script deployment ID'],
  [/\bAIza[\w-]+/i, 'Google API key'],
  [/\bPERS-\d+\b/i, 'internal person identifier'],
  [/\bEV-[A-Za-z0-9_-]+/i, 'internal activity identifier'],
  [/Prospect(?:会員|人物)ID/i, 'internal person/member ID label'],
  [/["']?(?:personKey|memberKey|prospectPersonId)["']?\s*:/i, 'person-key field'],
  [/LINE_(?:CHANNEL_)?SECRET/i, 'secret binding name'],
];

function gitBlobSha(content) {
  const bytes = Buffer.from(content.replace(/\r\n/g, '\n'), 'utf8');
  return createHash('sha1')
    .update(`blob ${bytes.length}\0`)
    .update(bytes)
    .digest('hex');
}

function parseFrozenJson(source, label) {
  const marker = 'Object.freeze(';
  const start = source.indexOf(marker);
  const end = source.lastIndexOf(');');
  if (start < 0 || end < 0 || end <= start) {
    throw new Error(`${label}: Object.freeze JSON payload not found`);
  }
  return JSON.parse(source.slice(start + marker.length, end));
}

function snapshotIdFromSource(source, label) {
  const match = source.match(/["']?snapshotId["']?\s*:\s*["']([^"']+)["']/);
  if (!match) throw new Error(`${label}: snapshotId not found`);
  return match[1];
}

function add(errors, condition, message) {
  if (!condition) errors.push(message);
}

function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year
    && parsed.getUTCMonth() === month - 1
    && parsed.getUTCDate() === day;
}

export async function validateSnapshot(rootDir = process.cwd()) {
  const errors = [];
  const manifestPath = resolve(rootDir, 'snapshot-manifest.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

  add(errors, manifest.schemaVersion === 1, 'manifest schemaVersion must be 1');
  add(errors, isValidIsoDate(manifest.asOf), 'manifest asOf must be a valid YYYY-MM-DD');
  add(errors, Boolean(manifest.snapshotId), 'manifest snapshotId is required');
  add(errors, Boolean(manifest.scoreVersion), 'manifest scoreVersion is required');

  const sources = {};
  for (const file of REQUIRED_FILES) {
    const content = await readFile(resolve(rootDir, file), 'utf8');
    sources[file] = content;
    add(errors, manifest.files?.[file] === gitBlobSha(content), `${file}: manifest blob hash mismatch`);
    for (const [pattern, label] of PRIVATE_PATTERNS) {
      add(errors, !pattern.test(content), `${file}: prohibited ${label}`);
    }
  }

  add(errors, Object.keys(manifest.files || {}).length === REQUIRED_FILES.length,
    'manifest must list exactly the four public data files');

  const data = parseFrozenJson(sources['data.js'], 'data.js');
  const events = parseFrozenJson(sources['event-data.js'], 'event-data.js');
  try { if (data.retentionAvailability) validateRetentionAvailability(data, parseFrozenJson(sources['retention-data.js'], 'retention-data.js'), parseFrozenJson(sources['school-age-data.js'], 'school-age-data.js')); }
  catch (error) { add(errors, false, error.message); }

  add(errors, data.asOf === manifest.asOf, 'data.js asOf must match manifest');
  add(errors, data.snapshotId === manifest.snapshotId, 'data.js snapshotId must match manifest');
  if (data.memberComposition !== undefined) {
    try { validateMemberComposition(data.memberComposition, data); } catch (error) { add(errors, false, error.message); }
  }
  if (data.admissions !== undefined) {
    try { validateAdmissions(data.admissions); } catch (error) { add(errors, false, error.message); }
  }
  if (data.admissionConversion !== undefined) {
    try { validateAnnualConversion(data); } catch (error) { add(errors, false, error.message); }
  }
  try { validatePublishedETeam(data); } catch (error) { add(errors, false, error.message); }
  if (data.withdrawalHistory !== undefined) {
    try { validateWithdrawalHistory(data.withdrawalHistory, data); } catch (error) { add(errors, false, error.message); }
  }
  if(data.acquisitionHistory!==undefined){
    try{validateAcquisitionHistory(data.acquisitionHistory,data)}catch(error){add(errors,false,error.message)}
  }
  if (data.admissionHistory !== undefined) {
    try { validateAdmissionHistory(data.admissionHistory, data); } catch (error) { add(errors, false, error.message); }
  }
  if (data.admissionConversionHistory !== undefined) {
    // An ok monthly series is only meaningful against the annual counts it must add up to.
    add(errors, data.admissionConversionHistory?.status !== 'ok' || data.admissionConversion !== undefined, 'TRIAL_CONVERSION_HISTORY_ANNUAL_MISSING');
    try { validateTrialConversionHistory(data.admissionConversionHistory, data); } catch (error) { add(errors, false, error.message); }
  }
  if (data.comparison?.admissions !== undefined) {
    try { validateAdmissions(data.comparison.admissions, 'COMPARISON_ADMISSIONS'); } catch (error) { add(errors, false, error.message); }
  }
  if (data.admissionNoticeBaseline !== undefined) {
    try {
      add(errors, Boolean(reconciledNoticeBaseline(data, data.admissionNoticeBaseline)), 'Unverified admission notice baseline');
    } catch (error) { add(errors, false, error.message); }
  }
  add(errors, data.scoreVersion === manifest.scoreVersion, 'data.js scoreVersion must match manifest');
  add(errors, events.scoringVersion === manifest.scoreVersion, 'event-data.js scoringVersion must match manifest');
  if (events.memberDefinition !== undefined) {
    add(errors, events.memberDefinition?.id === data.memberDefinition?.id,
      'event-data.js memberDefinition must match data.js');
  }
  for (const file of REQUIRED_FILES.slice(1)) {
    add(errors, snapshotIdFromSource(sources[file], file) === manifest.snapshotId,
      `${file}: snapshotId must match manifest`);
  }

  const teamIds = ['A', 'B', 'C', 'D'];
  const dataTeams = new Map((data.teams || []).map((team) => [team.id, team]));
  for (const teamId of teamIds) {
    add(errors, dataTeams.has(teamId), `data.js missing team ${teamId}`);
    add(errors, Boolean(events.teams?.[teamId]), `event-data.js missing team ${teamId}`);
    if (dataTeams.has(teamId) && events.teams?.[teamId]) {
      add(errors, dataTeams.get(teamId).metrics?.event === events.teams[teamId].score,
        `team ${teamId}: event score differs between data.js and event-data.js`);
    }
  }
  const operationalMemberTotal = teamIds.reduce((sum, teamId) => sum + (dataTeams.get(teamId)?.members || 0), 0);
  add(errors, data.headline?.members === operationalMemberTotal,
    'headline members must equal the sum of team members');
  add(errors, data.teams?.length === teamIds.length && dataTeams.size === teamIds.length,
    'data.js must contain exactly teams A, B, C, D');
  const weights = new Map((data.weights || []).map((weight) => [weight.key, weight.value]));
  if (data.scoreVersion === 'v7-operational-member-denominator' && weights.size) {
    for (const team of data.teams || []) {
      const withheld = data.retentionAvailability?.teams?.[team.id]?.scoreAvailable === false;
      for (const key of weights.keys()) add(errors, key === 'retention' && withheld ? team.metrics?.[key] === null : Number.isFinite(team.metrics?.[key]), `team ${team.id}: ${key} must be a verified score`);
      if (withheld) {
        add(errors, team.overall === null, `team ${team.id}: incomplete overall must be null`);
        continue;
      }
      const overall = [...weights].reduce((sum, [key, weight]) => sum + (team.metrics?.[key] || 0) * weight / 100, 0);
      add(errors, team.overall === Math.floor(overall), `team ${team.id}: overall must equal weighted metrics`);
    }
    const incomplete = data.teams.some(team => data.retentionAvailability?.teams?.[team.id]?.scoreAvailable === false);
    const ranks = incomplete ? [] : [...(data.teams || [])].sort((left, right) => right.overall - left.overall).map((team) => team.id);
    for (const [index, id] of ranks.entries()) {
      const expectedRank = data.metricDefinitions?.family === 'referral-volume-rate-v2'
        ? 1 + data.teams.filter(team => team.overall > dataTeams.get(id).overall).length : index + 1;
      add(errors, dataTeams.get(id)?.rank === expectedRank, `team ${id}: rank must match overall`);
    }
  }

  if (data.metricDefinitions?.family === 'referral-volume-rate-v2') {
    const points = data.teams.map(team => team.benchmark?.referralPoints);
    add(errors, points.every(n => Number.isSafeInteger(n) && n >= 0), 'referral points must be anonymous non-negative counts');
    add(errors, data.metricLabels?.family === '紹介力', 'referral label must match definition');
    data.teams.forEach(team => {
      const rates = data.teams.map(t => t.benchmark?.referralRate);
      const members = team.benchmark?.referralMembers;
      add(errors, Number.isSafeInteger(members) && members > 0 && members === team.members, `team ${team.id}: referral denominator must match current members`);
      add(errors, Number.isFinite(team.benchmark?.referralRate) && Math.abs(team.benchmark.referralRate - team.benchmark.referralPoints / members * 100) < 1e-8, `team ${team.id}: referral rate must match points / members`);
      const expected = Math.max(...points) === 0 ? 0 : Math.round(percentileScore(team.benchmark?.referralPoints, points) * 0.7 + percentileScore(team.benchmark?.referralRate, rates) * 0.3);
      add(errors, team.metrics.family === expected, `team ${team.id}: referral score must use volume 70 / rate 30`);
    });
  }
  const comparison = data.comparison;
  if (comparison !== undefined && comparison !== null) {
    add(errors, typeof comparison.scoreVersion === 'string' && comparison.scoreVersion.length > 0,
      'comparison scoreVersion is required');
    add(errors, isValidIsoDate(comparison.previousAsOf), 'comparison previousAsOf must be a valid YYYY-MM-DD');
    add(errors, comparison.previousAsOf <= data.asOf, 'comparison must not be newer than current');
    add(errors, typeof comparison.previousAsOfLabel === 'string' && comparison.previousAsOfLabel.length > 0,
      'comparison previousAsOfLabel is required');
    add(errors, typeof comparison.memberDefinition?.id === 'string' && comparison.memberDefinition.id.length > 0,
      'comparison memberDefinition is required');
    add(errors, Number.isSafeInteger(comparison.headline?.members) && comparison.headline.members >= 0,
      'comparison headline members must be a non-negative integer');

    const comparisonTeams = new Map((comparison.teams || []).map((team) => [team.id, team]));
    add(errors, comparison.teams?.length === teamIds.length && comparisonTeams.size === teamIds.length && teamIds.every((teamId) => comparisonTeams.has(teamId)),
      'comparison must contain exactly teams A, B, C, D');
    const comparisonTotal = teamIds.reduce((sum, teamId) => sum + (comparisonTeams.get(teamId)?.members || 0), 0);
    add(errors, comparison.headline?.members === comparisonTotal,
      'comparison headline members must equal the sum of team members');

    if (data.memberDeltaDefinition !== MEMBER_DELTA_DEFINITION) {
      const memberComparable = data.memberDefinition?.id === comparison.memberDefinition?.id;
      if (memberComparable && comparisonTeams.size === teamIds.length) {
        add(errors, Number.isSafeInteger(data.headline?.monthlyDelta),
          'headline monthlyDelta must be an integer');
        for (const teamId of teamIds) {
          const current = dataTeams.get(teamId);
          add(errors, Number.isSafeInteger(current?.monthlyDelta),
            `team ${teamId}: monthlyDelta must be an integer`);
        }
      } else {
        add(errors, data.headline?.monthlyDelta === null,
          'headline monthlyDelta must be null when member definitions differ');
        for (const teamId of teamIds) {
          add(errors, dataTeams.get(teamId)?.monthlyDelta === null,
            `team ${teamId}: monthlyDelta must be null when member definitions differ`);
        }
      }
    }
  }

  if (data.memberDeltaDefinition === MEMBER_DELTA_DEFINITION) {
    try { assertMemberMonthlyState(data); } catch (error) { add(errors, false, error.message); }
  } else if (data.memberDeltaDefinition !== undefined) {
    add(errors, false, 'memberDeltaDefinition is unsupported');
  }

  add(errors,
    events.events?.length === manifest.invariants?.expectedEligibleEventCount,
    `eligible event count must be ${manifest.invariants?.expectedEligibleEventCount}`);

  const excluded = new RegExp(manifest.invariants?.excludedEventNamePattern || '大会.*練習');
  for (const event of events.events || []) {
    add(errors, !excluded.test(event.name || ''), `excluded event leaked into public events: ${event.id}`);
    const participants = teamIds.reduce((sum, id) => sum + (event.teams?.[id]?.participants || 0), 0);
    const unassigned = event.total?.unassignedParticipants || 0;
    add(errors, participants + unassigned === event.total?.participants,
      `${event.id}: team participants do not reconcile to total`);
    if (events.scoringVersion === 'v7-operational-member-denominator') {
      const eligibleTeams = teamIds.filter((id) => event.teams?.[id]?.eligible !== false);
      const denominator = eligibleTeams.reduce((sum, id) => sum + (event.teams?.[id]?.members || 0), 0);
      add(errors, denominator === event.total?.members, `${event.id}: team denominators do not reconcile to total`);
      if (denominator > 0) add(errors, event.total?.rate === Number((event.total.participants / denominator * 100).toFixed(1)), `${event.id}: total rate must match denominator`);
      for (const id of eligibleTeams) {
        const team = event.teams[id];
        add(errors, Number.isSafeInteger(team?.members) && team.members > 0, `${event.id} ${id}: operational denominator is required`);
        add(errors, team?.participants <= team?.members, `${event.id} ${id}: participants exceed denominator`);
        add(errors, team?.rate === Number((team.participants / team.members * 100).toFixed(1)), `${event.id} ${id}: rate must match denominator`);
      }
    }
  }

  for (const upcoming of events.upcomingEvents || []) {
    add(errors, upcoming.status === 'provisional', `${upcoming.id}: upcoming status must be provisional`);
    add(errors, upcoming.aggregate === false, `${upcoming.id}: upcoming aggregate must be false`);
  }

  const event2024 = (events.events || []).find((event) => event.id === 'event-2024-summer');
  add(errors, Boolean(event2024), 'event-2024-summer is required for historical continuity');
  if (event2024) {
    const d = event2024.teams?.D;
    add(errors, d?.eligible === false, 'D must be ineligible for event-2024-summer');
    add(errors, d?.participants === null && d?.members === null && d?.rate === null,
      'D pre-launch values must be null for event-2024-summer');
  }

  return {
    ok: errors.length === 0,
    snapshotId: manifest.snapshotId,
    asOf: manifest.asOf,
    scoreVersion: manifest.scoreVersion,
    checkedFiles: REQUIRED_FILES,
    errors,
  };
}

async function main() {
  const root = process.argv[2] ? resolve(process.argv[2]) : process.cwd();
  const result = await validateSnapshot(root);
  console.log(JSON.stringify(result, null, 2));
  if (!result.ok) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error.stack || error.message);
    process.exitCode = 1;
  });
}
