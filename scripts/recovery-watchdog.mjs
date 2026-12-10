import { tokyoDate } from './daily-publication-gate.mjs';
import { beforeSourceDeadline } from './source-freshness-gate.mjs';

export function needsRecovery({ currentAsOf, targetDate, force = false, publicationStatus = 'complete' }) {
  const valid = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v;
  if (!valid(currentAsOf) || !valid(targetDate)) throw new Error('RECOVERY_DATE_INVALID');
  if (currentAsOf > targetDate) throw new Error('PUBLIC_SNAPSHOT_FUTURE_ASOF');
  if (!['complete', 'partial'].includes(publicationStatus)) throw new Error('PUBLICATION_STATUS_INVALID');
  return force || currentAsOf < targetDate || publicationStatus === 'partial';
}

// GitHub can answer a read with a 5xx or an empty/truncated JSON body.
// Retry reads only. Dispatching twice would start two publishers for one request.
export async function readRecoveryApi(read, sleep) {
  for (let attempt = 1; ; attempt++) {
    try {
      const result = await read();
      if (result == null || result === '') throw Error('RECOVERY_API_EMPTY_RESPONSE');
      return result;
    } catch (error) {
      const status = error.status;
      const badBody = /unexpected end of json input|RECOVERY_API_EMPTY_RESPONSE/i.test(error.message);
      const retryable = status === 429 || status >= 500 && status < 600 ||
        ((!status || status === 200) && (badBody || ['ECONNRESET', 'ETIMEDOUT'].includes(error.code)));
      if (!retryable || attempt === 3) throw error;
      await sleep(attempt * 2000);
    }
  }
}

// Poll the uniquely named child, not the latest unrelated successful workflow.
// 360 x 15s = 90 min: the publisher may wait up to 60 min for upstream readiness.
export async function waitForRecovery({ listRuns, getRun, sleep, requestId, attempts = 360 }) {
  let run;
  for (let i = 0; i < attempts; i++) {
    if (run?.id && getRun) {
      const id = run.id;
      run = await readRecoveryApi(async () => {
        const detail = await getRun(id);
        if (!detail?.status) throw Error('RECOVERY_API_EMPTY_RESPONSE');
        if (detail.id !== id) throw Error('RECOVERY_PUBLISHER_ID_MISMATCH');
        return detail;
      }, sleep);
    } else {
      const runs = await readRecoveryApi(async () => {
        const result = await listRuns();
        if (!Array.isArray(result)) throw Error('RECOVERY_API_EMPTY_RESPONSE');
        return result;
      }, sleep);
      run = runs.find(r => r.display_title === `Savant recovery ${requestId}` && r.event === 'workflow_dispatch' && r.head_branch === 'main');
    }
    if (run?.status === 'completed') {
      if (run.conclusion !== 'success') throw new Error('RECOVERY_PUBLISHER_FAILED');
      return run;
    }
    if (i + 1 < attempts) await sleep(15000);
  }
  throw new Error('RECOVERY_PUBLISHER_TIMEOUT');
}

export function publisherDeferred(jobs, targetDate, publishedAsOf, now = new Date()) {
  const previousDay = new Date(Date.parse(targetDate) - 86400000).toISOString().slice(0, 10);
  return tokyoDate(now) === targetDate && beforeSourceDeadline(now) && publishedAsOf === previousDay &&
    jobs.some(job => job.conclusion === 'success' && job.steps?.some(step =>
    step.name === `Source pending before deadline for ${targetDate}` && step.conclusion === 'success'));
}

// GPT watchdog pulse without PR/merge: a branch named like this, differing from main only
// in the trigger file, starts the recovery workflow. Publishing still runs on main.
export const PULSE_BRANCH_PREFIX = 'refs/heads/automation/savant-recovery-';
export const PULSE_TRIGGER_PATH = '.github/savant-recovery-trigger';
const PULSE_REF = /^refs\/heads\/automation\/savant-recovery-[0-9A-Za-z._-]{1,80}$/;

export function isPulseBranchRef(ref) {
  return typeof ref === 'string' && PULSE_REF.test(ref);
}

// Fail closed: any file other than the trigger (or an empty diff) means this is not a pulse.
export function validatePulseBranch({ ref, changedFiles }) {
  if (!isPulseBranchRef(ref)) throw new Error('PULSE_BRANCH_REF_INVALID');
  if (!Array.isArray(changedFiles) || changedFiles.length !== 1 || changedFiles[0] !== PULSE_TRIGGER_PATH) {
    throw new Error('PULSE_BRANCH_DIFF_NOT_TRIGGER_ONLY');
  }
  return true;
}
