import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
// Exercise the same display helpers that run inside the standalone staff bundle, without a browser or network.
const helpers = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m => m[1]).filter(script => /const (admissionSeries|buildResearch) = /.test(script));
const { admissionSeries, compareReading, buildResearch, buildStandings, portalTrialRows, previousScoreLookup, scoreDistribution, admissionLedger } = runInNewContext(
  helpers.join('\n') + '\n({ admissionSeries, compareReading, buildResearch, buildStandings, portalTrialRows, previousScoreLookup, scoreDistribution, admissionLedger })'
);

const asOf = '2026-07-12', fiscalYear = 2026;
const snapshot = () => ({
  asOf,
  teams: [
    { id: 'A', members: 100, benchmark: { admissionRate: 80, admissionPreviousRate: 60 } },
    { id: 'D', members: 50 },
    { id: 'E', members: 10 }
  ],
  admissions: {
    asOf, fiscalYear, definition: 'member-master-admission-date-annual-v1',
    teams: { A: { cumulative: 16 }, D: { cumulative: 3 }, E: { cumulative: 0 } }
  },
  admissionHistory: {
    asOf, fiscalYear, definition: 'member-master-admission-date-monthly-v1',
    months: ['2026-04', '2026-05', '2026-06', '2026-07', '2026-08'],
    teams: { A: [3, 6, 0, 7, null], D: [1, 1, 1, 0, null], E: [0, 0, 0, 0, null] },
    total: [4, 7, 1, 7, null]
  },
  admissionConversion: {
    asOf, fiscalYear, teams: { A: { trials: 10, admissions: 8, previousTrials: 5, previousAdmissions: 3 } }
  }
});

const read = (catalog, id, team = 'A') => catalog.find(metric => metric.id === id).rows.find(r => r.id === team);

test('logged-in portal trial refresh keeps its own counts, row order and one column per team', () => {
  const ids = ['A','B','C','D','E'];
  const labels = ['D TEAM 11名','B TEAM0名',' C TEAM\n1名 ','A TEAM0名','E TEAM24名'];
  assert.deepEqual(Array.from(portalTrialRows(labels,ids), x => [x.id,x.count]),
    [['D','11'],['B','0'],['C','1'],['A','0'],['E','24']]);
  for (const last of ['C TEAM5名','F TEAM4名','E TEAM確認中','E TEAM-1名','E TEAM1名<script>']) {
    assert.equal(portalTrialRows([...labels.slice(0,4),last],ids), null);
  }
  assert.equal(portalTrialRows(labels.slice(0,4),ids), null);
  assert.match(html, /\.trial-summary-breakdown \{[^}]*grid-auto-flow: column;[^}]*grid-auto-columns: minmax\(0,1fr\)/);
  assert.match(html, /new MutationObserver\(adaptPortalTrials\)/);
});

test('top-level matrix includes every team and score without an accordion or a designated opponent', () => {
  const top = html.slice(html.indexOf('<section class="hero"'), html.indexOf('<main class="container main"'));
  assert.match(top, /<table id="score-matrix"/);
  assert.match(top, /id="leaders-list"/);
  assert.doesNotMatch(top, /<details/);
  assert.match(html, /const scoreRows = \["overall", \.\.\.metricKeys\]/);
  assert.match(html, /data-inspect="\$\{key\}"/);
  assert.doesNotMatch(html, /bt-vs-left|bt-vs-right|ライバル比較|対戦相手| vs |点接近|首位差5点以内|最小差/);
});

test('admission series reconciles all teams, keeps confirmed zero, and excludes future months', () => {
  const data = snapshot();
  const series = admissionSeries(data, 'ALL');
  assert.deepEqual(Array.from(series, r => r.total), [4, 11, 12, 19]);
  assert.equal(admissionSeries(data, 'E').at(-1).total, 0);
  const metrics = buildResearch(data);
  assert.equal(read(metrics, 'actual').value, 16);
  assert.equal(read(metrics, 'thisMonth').value, 7);
  assert.equal(read(metrics, 'lastThree').value, 9);
  assert.equal(read(metrics, 'peak').detail, '5月');
  assert.equal(read(metrics, 'conversion').value, 80);
  assert.equal(read(metrics, 'priorRate').value, 60);
  assert.equal(read(metrics, 'pending').value, 2);
  assert.equal(read(metrics, 'converted').value, 8);
  assert.equal(read(metrics, 'conversion', 'E').value, null);
});

test('an incomplete, stale or mismatched publication cannot form a cumulative curve', () => {
  for (const mutate of [
    d => { d.admissionHistory.asOf = '2026-07-11'; },
    d => { d.admissionHistory.fiscalYear--; },
    d => { d.admissionHistory.teams.A[2] = null; },
    d => { d.admissionHistory.teams.A[2] = -1; },
    d => { d.admissions.teams.D.cumulative++; },
    d => { d.admissionHistory.total[0]++; },
    d => { d.admissions.definition = 'other'; }
  ]) {
    const data = snapshot();
    mutate(data);
    assert.equal(admissionSeries(data, 'ALL'), null);
    assert.equal(admissionLedger(data), null);
  }
  const data = snapshot();
  data.admissionConversion.fiscalYear--;
  assert.equal(read(buildResearch(data), 'conversion').value, null);
  assert.equal(read(buildResearch(data), 'actual').value, 16);
});

test('both sort directions place missing values last and preserve signed readings', () => {
  const values = [null, -1, 0, 3, null];
  assert.deepEqual([...values].sort((a,b) => compareReading(a,b,1)), [-1,0,3,null,null]);
  assert.deepEqual([...values].sort((a,b) => compareReading(a,b,-1)), [3,0,-1,null,null]);
});

test('closed months use pooled trial counts and only dated withdrawals from the matching publication', () => {
  const data = snapshot();
  const { months } = data.admissionHistory;
  data.admissionConversionHistory = {
    asOf, fiscalYear, months, definition: 'trial-attendance-fiscal-monthly-v1', status: 'ok',
    teams: { A: { trials: [1, 2, 7, 20], admissions: [0, 1, 7, 0] } }
  };
  data.withdrawalHistory = {
    asOf, fiscalYear, months, definition: 'member-retirement-explicit-stop-detected-v1',
    teams: { A: { unknownMonth: 25, months: [0, 1, 5, 6].map((count,i) => ({ count, month: months[i] })) } }
  };
  const metrics = buildResearch(data);
  assert.equal(read(metrics, 'recentConversion').value, 80);
  assert.equal(read(metrics, 'recentTrials').value, 10);
  assert.equal(read(metrics, 'recentAdmissions').value, 8);
  assert.equal(read(metrics, 'exits1').value, 5);
  assert.equal(read(metrics, 'exits3').value, 6);
  assert.equal(read(metrics, 'exits3', 'D').value, null);
  data.admissionConversionHistory.teams.A.trials[1] = null;
  data.withdrawalHistory.teams.A.months[0] = null;
  assert.equal(read(buildResearch(data), 'recentConversion').value, null);
  assert.equal(read(buildResearch(data), 'exits3').value, null);
});

test('research distinguishes unique children, placements, referral points and answered surveys', () => {
  const data = snapshot();
  data.teams[0].metricEvidence = {
    asOf, growth: { status: '算出済', top30Children: 5, top10: 2, top10to20: 4, top20to30: 3 },
    family: { asOf, fiscalYear, definition: 'referral-volume-rate-v2', points: 8, siblingPoints: 2, trialPoints: 6 }
  };
  data.teams[2].metricEvidence = { asOf, growth: { status: '履歴待ち', top30Children: 0, top10: 0 } };
  data.acquisitionHistory = { asOf, status: 'ok', teams: { A: { flyer: 9, referral: 1, other: 2, unknown: 4 } } };
  data.memberComposition = { asOf, status: 'ok', teams: {
    A: { members: 100, tenure: { lt3: 10, m3to6: 5, m6to12: 3 }, summary: { knownTenure: 100, tenureMonthsTotal: 1800 } },
    E: { members: 9, tenure: { lt3: 8 } }
  } };
  const metrics = buildResearch(data);
  assert.equal(new Set(metrics.map(item => item.id)).size, metrics.length);
  assert.equal(read(metrics, 'topChildren').value, 5);
  assert.equal(read(metrics, 'placements').value, 9);
  assert.equal(read(metrics, 'perChild').value, 1.8);
  assert.equal(read(metrics, 'topChildren', 'E').value, null);
  assert.equal(read(metrics, 'top10', 'E').value, null);
  assert.equal(read(metrics, 'siblingMix').value, 25);
  assert.equal(read(metrics, 'source-flyer').value, 75);
  assert.equal(read(metrics, 'firstYear').value, 18);
  assert.equal(read(metrics, 'memberYears').value, 150);
  assert.equal(read(metrics, 'newcomers', 'E').value, null);
  data.teams[0].metricEvidence.asOf = '2026-07-11';
  assert.equal(read(buildResearch(data), 'perChild').value, null);
});

test('school and tenure rates respect the publication threshold including the exact boundary', () => {
  const counts = { asOf, minimumSample: 20, teams: {
    A: { rates: [45], samples: [20] }, E: { rates: [89.5], samples: [19] }
  } };
  const metrics = buildResearch(snapshot(), { ...counts, months: [12] }, { ...counts, milestones: ['小6→中1'] });
  for (const id of ['month12','school小6→中1']) {
    assert.equal(read(metrics, id).value, 45);
    assert.equal(read(metrics, id, 'E').value, null);
    assert.equal(read(metrics, id, 'E').detail, '対象 19人');
  }
});

test('future events and pre-launch results do not contribute to D attendance or counts', () => {
  const event = (startDate, rate, eligible = true) => ({
    startDate, endDate: startDate, shortName: '対象回', total: { rate: 15 },
    teams: { D: { eligible, participants: rate, members: 100, rate } }
  });
  const events = {
    asOf, events: [
      event('2025-03-31', 90), event('2025-04-01', 20), event('2025-05-11', 15),
      event('2025-11-01', 60, false), event('2026-08-01', 80)
    ],
    upcomingEvents: [event('2026-09-06', 100)]
  };
  const metrics = buildResearch(snapshot(), null, null, events);
  assert.equal(read(metrics, 'eventPeak', 'D').value, 20);
  assert.equal(read(metrics, 'eventTotal', 'D').value, 35);
  assert.equal(read(metrics, 'aboveTotal', 'D').value, 1);
  assert.equal(read(metrics, 'aboveTotal', 'D').detail, '対象 2回');
  assert.equal(read(metrics, 'event-2025-03-31', 'D').value, null);
  assert.equal(read(metrics, 'eventPeak', 'E').value, null);
  assert.ok(!metrics.some(m => m.id.startsWith('event-2026')));
});

test('estimates use only the next higher score and a verified strict overtake after re-indexing', () => {
  const teams = [{ id: 'A', overall: 76 }, { id: 'D', overall: 60 }, { id: 'B', overall: 67 }];
  const plan = { admissions: 30, referralTrials: 7, referredAdmissions: 7, pass: true, ownScore: 66, rivalScore: 65, rank: 2 };
  const goal = {
    definition: 'future-admission-referral-gains-v2', status: 'ready', targetId: 'B', gap: 7, scenarios: [plan]
  };
  const inspect = (changes = {}, scenario = plan) => buildStandings({
    teams, overtakeTargets: { D: { ...goal, scenarios: [scenario], ...changes } }
  }).preview(teams[1]);
  assert.equal(inspect().note, '入会あと30人（うち紹介入会7人）');
  assert.equal(inspect().gap, '7点');
  assert.equal(inspect().above, 67);
  assert.match(inspect().projection, /66点で2位/);
  assert.match(inspect({ status: 'no-plan', scenarios: [] }).note, /目安なし/);
  assert.equal(inspect({}, { ...plan, admissions: 0, referredAdmissions: 0 }).note, '紹介体験あと7人');
  for (const bad of [{ targetId: 'A' }, { gap: 6 }, { definition: 'old' }, { scenarios: [] }]) {
    assert.equal(inspect(bad).projection, null);
    assert.equal(inspect(bad).note, '目安は確認中');
  }
  for (const bad of [{ pass: false }, { rivalScore: 66 }, { referredAdmissions: 31 }, { rank: 3 }]) {
    assert.equal(inspect({}, { ...plan, ...bad }).projection, null);
  }
  assert.equal(buildStandings({ teams }).preview(teams[0]).note, '2位との差 9点');
  teams[2].overall = 76;
  assert.equal(buildStandings({ teams }).preview(teams[0]).note, '同率首位');
  teams[1].overall = null;
  assert.equal(inspect().rank, '—');
});

const withComparison = () => {
  const data = snapshot();
  data.scoreVersion = 'current';
  data.memberDefinition = {id:'members-v2'};
  data.metricDefinitions = {retention:'retention-v2', family:'family-v2'};
  data.comparison = {
    scoreVersion:data.scoreVersion,
    memberDefinition:{...data.memberDefinition},
    metricDefinitions:{...data.metricDefinitions},
    previousAsOf:'2026-07-11',
    admissions:{...data.admissions, asOf:'2026-07-11'},
    teams:[
      {id:'D',overall:55,metrics:{event:60,retention:45}},
      {id:'A',overall:77,metrics:{event:80,retention:70}},
      {id:'E',overall:null,metrics:{event:null,retention:0}}
    ]
  };
  return data;
};

test('score changes use team identity and distinguish no change, zero and unavailable scores', () => {
  const previous = previousScoreLookup(withComparison());
  assert.equal(previous('A','overall',76), -1);
  assert.equal(previous('D','event',62), 2);
  assert.equal(previous('D','retention',45), 0);
  assert.equal(previous('E','event',62), null);
  assert.equal(previous('E','retention',4), 4);
  assert.equal(previous('E','overall',52), null);
  assert.equal(previous('D','event',null), null);
  assert.equal(previous('C','overall',60), null);
});

test('cross-period, ambiguous and incompatible snapshots cannot supply score changes', () => {
  for (const mutate of [
    d => { delete d.comparison; },
    d => { d.comparison.scoreVersion = 'old'; },
    d => { d.comparison.metricDefinitions.family = 'old'; },
    d => { d.comparison.memberDefinition.id = 'old'; },
    d => { d.comparison.admissions.fiscalYear--; },
    d => { d.comparison.admissions.definition = 'old'; },
    d => { d.comparison.admissions.asOf = '2026-07-10'; },
    d => { d.admissions.asOf = '2026-07-10'; },
    d => { d.comparison.teams.push(d.comparison.teams[0]); },
    ...['2026-02-29',asOf,'2026-07-13'].map(day => d => {
      d.comparison.previousAsOf = d.comparison.admissions.asOf = day;
    })
  ]) {
    const data = withComparison();
    mutate(data);
    assert.equal(previousScoreLookup(data), null);
  }
});

test('distributions use the observed teams for each index and keep the exact median', () => {
  const teams = [71,null,0,54,67].map(event => ({metrics:{event}}));
  const summary = scoreDistribution(teams,'event');
  assert.deepEqual({...summary}, {low:0,high:71,count:4,median:60.5});
  assert.equal(scoreDistribution(teams.slice(1),'event').median,54);
  assert.equal(scoreDistribution(teams.slice(0,1),'event').median,71);
  assert.equal(scoreDistribution(teams,'retention'),null);
});

test('the admissions matrix reconciles every month and shares one verified date axis', () => {
  const matrix = admissionLedger(snapshot());
  assert.deepEqual(Array.from(matrix,r=>r.month), ['2026-04','2026-05','2026-06','2026-07']);
  assert.deepEqual(Array.from(matrix.at(-1).cells,c=>[c.id,c.count,c.total]), [['A',7,16],['D',0,3],['E',0,0]]);
  for (const row of matrix) {
    assert.equal(row.cells.reduce((n,x)=>n+x.count,0), row.all.count);
    assert.equal(row.cells.reduce((n,x)=>n+x.total,0), row.all.total);
  }
});

test('research includes Grand Fes in the same comparisons once, then switches to attendance',()=>{
  const data = {...snapshot(),asOf:'2026-12-20'};
  const entries = [...'ABCDE'].map((id,i)=>[id,[75,63,59,30,3][i],[338,315,222,211,19][i]]);
  data.teams = entries.map(([id])=>({id,benchmark:{eventRate:20,repeatRate:null}}));
  const prior = {startDate:'2026-08-09',shortName:'夏',teams:{C:{participants:10,members:100,rate:10}},total:{rate:15}};
  const events = {asOf:data.asOf,events:[prior],grandFesEntries:{asOf:data.asOf,entries}};
  const catalog = ()=>buildResearch(data,null,null,events);
  const first = catalog(), key='event-2027-01-31';
  assert.equal(read(first,'eventTotal','C').value,69);
  assert.equal(read(first,'eventAvg','C').detail,'対象 2回');
  assert.equal(read(first,'eventPeak','C').detail,'第3回グランドフェス');
  assert.equal(read(first,'aboveTotal','C').value,1);
  assert.equal(read(first,'aboveTotal','E').value,0);
  assert.equal(read(first,key,'E').detail,'3 / 19人');
  assert.equal(read(first,'repeat','E').value,null);
  assert.equal(events.events.length,1);
  data.asOf=events.asOf='2027-02-01';
  assert.equal(catalog().some(m=>m.id===key),false);
  events.grandFesAttendance={asOf:data.asOf,entries:entries.map(([id,n,d])=>[id,n-1,d])};
  assert.equal(read(catalog(),'eventTotal','C').value,68);
  assert.equal(read(catalog(),key,'E').detail,'2 / 19人');
  events.events.unshift({...prior,startDate:'2027-01-31',name:'第3回グランドフェス'});
  assert.equal(catalog().filter(m=>m.id===key).length,1);
  assert.equal(read(catalog(),'eventTotal','C').value,20);
});
