/** Rules every workflow has to keep. Plain text checks: the repo has no YAML dependency. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../.github/workflows/', import.meta.url);
const workflows = readdirSync(dir).map(name => ({ name, text: readFileSync(new URL(name, dir), 'utf8') }));

function jobs(text: string): Array<{ id: string; body: string }> {
  const section = text.split(/^jobs:\s*$/m)[1] ?? '';
  return section.split(/^  (?=[\w-]+:\s*$)/m).slice(1).map(b => ({ id: b.split(':')[0]!, body: b }));
}

test('every job has a time limit: a hung one would hold the queue for 6 hours', () => {
  for (const { name, text } of workflows) {
    assert.ok(jobs(text).length > 0, name);
    for (const { id, body } of jobs(text)) {
      if (/^    uses:/m.test(body)) continue; // a reusable workflow sets its own
      assert.match(body, /^    timeout-minutes: \d+$/m, `${name} → ${id}`);
    }
  }
});

test('whoever shares the pages or bsky-post group waits in line instead of cancelling the one before', () => {
  let found = 0;
  for (const { name, text } of workflows) {
    for (const m of text.matchAll(/group: (pages|bsky-post)\n(.*\n.*\n)/g)) {
      found++;
      assert.match(m[2]!, /queue: max/, `${name} → ${m[1]}`);
      assert.match(m[2]!, /cancel-in-progress: false/, `${name} → ${m[1]}`);
    }
  }
  assert.equal(found, 5);
});

test('inputs and event text reach shell scripts through env, never pasted in', () => {
  for (const { name, text } of workflows) {
    const lines = text.split('\n');
    let runIndent = -1;
    for (const [i, line] of lines.entries()) {
      const indent = line.search(/\S/);
      if (runIndent >= 0 && indent >= 0 && indent <= runIndent) runIndent = -1;
      const run = /^(\s*)(- )?run:/.exec(line);
      if (run) runIndent = run[1]!.length + (run[2] ? 2 : 0);
      if (runIndent >= 0) assert.doesNotMatch(line, /\$\{\{[^}]*(inputs\.|github\.event\.)/, `${name}:${i + 1}`);
    }
  }
});

test('the PR checks run read-only and without secrets', () => {
  const ci = workflows.find(w => w.name === 'ci.yml')!.text;
  assert.match(ci, /^on:\n  pull_request:/m);
  assert.doesNotMatch(ci, /secrets\.|: write|pull_request_target/);
  assert.match(ci, /^permissions:\n  contents: read$/m);
});

test('no workflow or job sets BASE_URL for its builds: Astro would use it as the base of every link', () => {
  for (const { name, text } of workflows) {
    assert.doesNotMatch(text, /^ {0,6}BASE_URL:/m, name); // step env is indented deeper
    for (const step of text.split(/^      - /m)) {
      if (/npm run build|astro build/.test(step)) assert.doesNotMatch(step, /BASE_URL/, name);
    }
  }
});

test('published posts are recorded even when the job is cancelled or runs out of time', () => {
  for (const name of ['collect.yml', 'bsky-queue.yml']) {
    const job = jobs(workflows.find(w => w.name === name)!.text).find(j => j.body.includes('bsky-queue-drain.ts'))!.body;
    const steps = job.split(/^      - /m);
    assert.match(steps.find(s => s.includes('commit-data'))!, /if: \$\{\{ always\(\)/, name);
    const jobLimit = Number(/^    timeout-minutes: (\d+)/m.exec(job)![1]);
    for (const step of steps.filter(s => /scripts\/(post|bsky-queue-drain)\.ts/.test(s))) {
      const limit = Number(/timeout-minutes: (\d+)/.exec(step)?.[1] ?? Infinity);
      assert.ok(limit <= jobLimit - 5, `${name}: leave time to commit`);
    }
  }
});

test('redeploy runs on a plain flag: GitHub drops job outputs that contain a secret, like the post URL', () => {
  const [post, redeploy] = ['post', 'redeploy'].map(id =>
    jobs(workflows.find(w => w.name === 'collect.yml')!.text).find(j => j.id === id)!.body);
  assert.match(post!, /^      posted: \$\{\{ steps\.pick\.outputs\.posted \}\}$/m);
  assert.match(redeploy!, /needs\.post\.outputs\.posted == 'true'/);
  for (const { name, text } of workflows) assert.doesNotMatch(text, /outputs\.bsky_url/, name);
  assert.match(readFileSync(new URL('./post.ts', import.meta.url), 'utf8'), /GITHUB_OUTPUT, 'posted=true\\n'/);
});
