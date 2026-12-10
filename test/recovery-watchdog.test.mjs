import test from 'node:test';
import assert from 'node:assert/strict';
import { publisherDeferred, waitForRecovery } from '../scripts/recovery-watchdog.mjs';

test('recovery tolerates transient empty and truncated reads without dispatching again', async () => {
  const run = { id: 134, display_title: 'Savant recovery test', event: 'workflow_dispatch', head_branch: 'main', status: 'queued' };
  let searches = 0;
  let polls = 0;
  const opts = {
    requestId: 'test', attempts: 3, sleep: async () => {},
    listRuns: async () => ++searches === 1 ? undefined : [run],
    getRun: async id => {
      assert.equal(id, run.id);
      if (++polls === 1) throw Object.assign(Error('Unexpected end of JSON input'), { status: 500 });
      return { ...run, status: 'completed', conclusion: 'success' };
    },
  };
  assert.equal((await waitForRecovery(opts)).id, run.id);
  assert.equal(searches, 2);
  assert.equal(polls, 2);
  let failures = 0;
  await assert.rejects(waitForRecovery({ ...opts, listRuns: async () => { failures++; return ''; } }), /EMPTY_RESPONSE/);
  assert.equal(failures, 3);
  await assert.rejects(waitForRecovery({ ...opts, listRuns: async () => { failures++; throw Object.assign(Error('denied'), { status: 403 }); } }), /denied/);
  assert.equal(failures, 4);
});

test('only a correlated pre-deadline pending step may retain yesterday', () => {
  const target = '2026-12-10';
  const early = new Date('2026-12-09T23:30Z');
  const step = { name: 'Source pending before deadline for ' + target, conclusion: 'success' };
  const jobs = [{ conclusion: 'success', steps: [step] }];
  assert.equal(publisherDeferred(jobs, target, '2026-12-09', early), true);
  assert.equal(publisherDeferred(jobs, target, '2026-12-08', early), false);
  assert.equal(publisherDeferred(jobs, target, '2026-12-09', new Date('2026-12-10T00:30Z')), false);
  assert.equal(publisherDeferred(jobs, target, '2026-12-09', new Date('2026-12-10T16:30Z')), false);
  assert.equal(publisherDeferred([], target, '2026-12-09', early), false);
  step.conclusion = 'skipped';
  assert.equal(publisherDeferred(jobs, target, '2026-12-09', early), false);
});
