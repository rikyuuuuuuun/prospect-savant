import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import test from 'node:test';
import vm from 'node:vm';

test('renders the trial summary and annual admission samples without a new section', async () => {
  const source = await readFile(resolve(process.cwd(), 'index.html'), 'utf8');
  assert.match(source, /<script src="\.\/trial-data\.js"><\/script>/);
  assert.match(source, /id="trial-summary"/);
  assert.match(source, /本日の体験/);
  assert.match(source, /trial-summary-breakdown/);
  assert.match(source, /data\.teams\.map\(team => team\.id\)/);
  assert.match(source, /benchmark-sample/);
  assert.match(source, /体験\$\{formatNumber.format\(entry.trials\)\}人 → 入会\$\{formatNumber.format\(entry.admissions\)\}人/);
});

test('annual counts reconcile with both full-precision and rounded team rates', async () => {
  const source = await readFile(resolve(process.cwd(), 'index.html'), 'utf8');
  const helper = source.slice(source.indexOf('const annualAdmissionSample ='), source.indexOf('const annualRealAdmissionSample ='));
  const render = new Function('trialData', 'formatNumber', helper + 'return annualAdmissionSample;');
  const sample = (trials, admissions, rate) =>
    render({ annual: { status: 'ok', teams: { E: { trials, admissions } } } }, new Intl.NumberFormat('ja-JP'))(
      { id: 'E', benchmark: { admissionRate: rate } });
  assert.equal(sample(12, 5, 5 / 12 * 100), '体験12人 → 入会5人');
  assert.equal(sample(12, 5, 41.7), '体験12人 → 入会5人');
  assert.equal(sample(12, 5, 100), '母数不整合');
  assert.equal(sample(12, 0, null), '母数不整合');
  assert.equal(sample(12, 0, 0), '体験12人 → 入会0人');
  assert.equal(sample(0, 0, null), '母数未取得');
});

test('keeps unavailable or stale daily data distinct from zero on the public UI', async () => {
  const source = await readFile(resolve(process.cwd(), 'index.html'), 'utf8');
  assert.match(source, /today\?\.status === "ok" && today\.date === tokyoDate\(\)/);
  assert.match(source, /確認中/);
  assert.match(source, /データ基準日をご確認ください/);
  assert.match(source, /人数は表示していません/);
});

test('includes responsive rules for the upper trial summary', async () => {
  const source = await readFile(resolve(process.cwd(), 'index.html'), 'utf8');
  assert.match(source, /\.trial-summary \{ display: grid; grid-template-columns: auto minmax\(0, 1fr\)/);
  assert.match(source, /\.trial-summary \{ grid-template-columns: 1fr; gap: 10px/);
  assert.match(source, /\.trial-summary-breakdown \{ gap: 5px/);
});

test('renders admission-date notices only from a verified cumulative comparison, never monthlyDelta', async () => {
  const source = await readFile(resolve(process.cwd(), 'index.html'), 'utf8');
  assert.match(source, /id="admission-notice"/);
  assert.match(source, /const newAdmissionItems/);
  assert.match(source, /reEnrollmentPolicy !== "including-reenrollment"/);
  assert.match(source, /futureAdmissionCount !== 0/);
  assert.match(source, /current\.asOf > previous\.asOf/);
  assert.match(source, /team-card-new/);
  assert.match(source, /新規入会 \+\$\{newAdmissionCount\}/);
  const start = source.indexOf('const newAdmissionItems');
  const admissionFunction = source.slice(start, source.indexOf('</script>', start));
  assert.doesNotMatch(admissionFunction, /monthlyDelta|\.members/);
  assert.equal(source.match(/newAdmissionItems\(data\)/g).length, 2);
  const notices = vm.runInNewContext(admissionFunction + '\nnewAdmissionItems');
  const snapshot = (asOf, d, e) => ({
    asOf, fiscalYear: '2026', definition: 'member-master-admission-date-annual-v1',
    reEnrollmentPolicy: 'including-reenrollment', futureAdmissionCount: 0,
    teams: { D: { cumulative: d }, E: { cumulative: e } },
  });
  const model = { teams: [{id:'D'}, {id:'E'}], admissions: snapshot('2026-11-30', 83, 11),
    comparison: { admissions: snapshot('2026-11-29', 83, 8) } };
  assert.deepEqual(Array.from(notices(model), ({id, count}) => [id, count]), [['E', 3]]);
  model.comparison.admissions = snapshot('2026-11-30', 85, 9);
  model.admissions = snapshot('2026-12-01', 83, 11);
  assert.equal(notices(model).length, 0);
  model.admissionNoticeBaseline = { asOf: '2026-12-01', previousAsOf: '2026-11-30', counts: { D: 83, E: 11 } };
  assert.equal(notices(model).length, 0); // A correction alone is not a new admission.
  model.admissions = snapshot('2026-12-01', 83, 12);
  assert.deepEqual(Array.from(notices(model), ({id, count}) => [id, count]), [['E', 1]]);
  model.admissionNoticeBaseline.previousAsOf = '2026-11-29';
  assert.equal(notices(model).length, 0);
});
