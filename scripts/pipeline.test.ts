import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES, TASKS, planTasks, runDataTasks, cardsNotLive, needsDeploy } from './pipeline.ts';

const DATA = ['discover', 'collect', 'history', 'graduates', 'notes'];

test('each mode runs exactly its tasks', () => {
  assert.deepEqual(planTasks('schedule'), [...DATA, 'deploy', 'post', 'redeploy']);
  assert.deepEqual(planTasks('issue'), ['submissions', 'deploy', 'queue']);
  assert.deepEqual(planTasks('push'), ['deploy']);
});

test('every mode satisfies its own dependencies, and every task is in one', () => {
  for (const mode of Object.keys(MODES)) assert.doesNotThrow(() => planTasks(mode), mode);
  const used = new Set(Object.keys(MODES).flatMap(planTasks));
  assert.deepEqual(Object.keys(TASKS).filter(t => !used.has(t as never)), []);
});

test('a manual list picks tasks, in pipeline order whatever order they are typed in', () => {
  assert.deepEqual(planTasks('deploy, history,collect'), ['collect', 'history', 'deploy']);
  assert.deepEqual(planTasks('deploy,deploy'), ['deploy']);
});

test('a missing dependency fails and names it instead of adding it', () => {
  for (const [list, message] of [
    ['redeploy', /"redeploy" needs "post"/],
    ['post', /"post" needs "deploy"/],
    ['queue', /"queue" needs "deploy"/],
    ['discover,deploy', /"discover" needs "collect"/],
    ['history', /"history" needs "collect"/],
    ['collect,graduates', /"graduates" needs "history"/],
    ['collect,notes', /"notes" needs "history"/],
  ] as const) assert.throws(() => planTasks(list), message, list);
});

test('an unknown or empty list fails and shows what is valid', () => {
  assert.throws(() => planTasks('collect,depoly'), /Unknown task "depoly".*deploy/s);
  assert.throws(() => planTasks('workflow_dispatch'), /Unknown task/);
  assert.throws(() => planTasks('toString'), /Unknown task/);
  assert.throws(() => planTasks(' , '), /No tasks/);
});

test('data tasks run in order; deploy and post are jobs of the workflow, not commands', () => {
  const ran: string[] = [];
  runDataTasks(planTasks('schedule'), t => { ran.push(t); return true; });
  assert.deepEqual(ran, DATA);
});

test('a required task that fails stops the run, an optional one does not', () => {
  const run = (failing: string) => {
    const ran: string[] = [];
    try {
      runDataTasks(planTasks('schedule'), t => { ran.push(t); return t !== failing; });
      return { ran, error: '' };
    } catch (e) { return { ran, error: (e as Error).message }; }
  };
  assert.deepEqual(run('collect').ran, ['discover', 'collect']);
  assert.match(run('collect').error, /collect/);
  assert.deepEqual(run('graduates'), { ran: DATA, error: '' });
  assert.deepEqual(run('notes'), { ran: DATA, error: '' });
});

test('cardsNotLive asks for the OG image of each queued card that has a page', async () => {
  const asked: string[] = [];
  const missing = await cardsNotLive(['a/live', 'b/gone', 'c/no-page', 'd/offline'], {
    hasPage: slug => slug !== 'c--no-page',
    isLive: async slug => {
      asked.push(slug);
      if (slug === 'd--offline') throw new Error('network');
      return slug === 'a--live';
    },
  });
  assert.deepEqual(asked, ['a--live', 'b--gone', 'd--offline']);
  assert.deepEqual(missing, ['b--gone', 'd--offline']);
});

test('issue runs only deploy when there is something new; other modes always do', () => {
  const issue = planTasks('issue');
  assert.equal(needsDeploy(issue, { changed: false, notLive: [] }), false);
  assert.equal(needsDeploy(issue, { changed: true, notLive: [] }), true);
  assert.equal(needsDeploy(issue, { changed: false, notLive: ['b--gone'] }), true, 'retries the deploy an earlier run lost');
  assert.equal(needsDeploy(planTasks('push'), { changed: false, notLive: [] }), true);
  assert.equal(needsDeploy(planTasks('collect'), { changed: true, notLive: [] }), false);
});
