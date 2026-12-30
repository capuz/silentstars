/** Runs the real collect.ts --pending in a copy of the repo layout, with GitHub mocked. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { translationHash } from './collect-i18n.ts';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const README = 'This tool reads a folder of notes and turns it into a small searchable site. '.repeat(12);

const MOCK = `
import { appendFileSync } from 'node:fs';
// No waiting between retries.
const realSetTimeout = globalThis.setTimeout;
globalThis.setTimeout = (fn, _ms, ...args) => realSetTimeout(fn, 0, ...args);
const recent = new Date(Date.now() - 86400000).toISOString();
const zero = { totalCount: 0 };
globalThis.fetch = async (url, init) => {
  const { owner, name } = JSON.parse(init.body).variables;
  appendFileSync(process.env.CALLS, owner + '/' + name + '\\n');
  if (owner === 'other') return new Response('<html>502</html>', { status: 502 });
  const repository = owner === 'gone' ? null : {
    nameWithOwner: owner + '/' + name, name, url: 'https://github.com/' + owner + '/' + name,
    description: 'Turns a folder of notes into a small searchable site.', homepageUrl: null,
    isFork: owner === 'forker', isArchived: false, createdAt: '2025-01-01T00:00:00Z', pushedAt: recent,
    stargazerCount: 12, forkCount: 1, hasDiscussionsEnabled: false, discussions: zero, fundingLinks: [],
    primaryLanguage: { name: 'Go' }, languages: { totalSize: 1000, edges: [{ size: 1000, node: { name: 'Go' } }] },
    repositoryTopics: { nodes: [] }, openIssues: zero, closedIssues: zero, watchers: zero, mentionableUsers: { totalCount: 1 }, mergedPRs: zero,
    pullRequests: zero, goodFirstIssues: { totalCount: 1 }, helpWantedIssues: zero,
    contribIssues: { nodes: [{ number: 1, title: 'Add a flag', url: 'https://x', createdAt: recent, updatedAt: recent, locked: false,
      labels: { nodes: [{ name: 'good first issue' }] }, assignees: zero, comments: zero, closedByPullRequestsReferences: zero }] },
    recentMergedPRs: { nodes: [] }, releases: { nodes: [] }, readme0: owner === 'lower' ? null : { text: ${JSON.stringify(README)} }, readme1: owner === 'lower' ? { text: ${JSON.stringify(README)} } : null, readme2: null,
    licenseFile: null, licenseInfo: { key: 'mit' },
    defaultBranchRef: { target: { history: { totalCount: 1, nodes: [{ committedDate: recent, author: { user: { login: owner } } }] } } },
  };
  return new Response(JSON.stringify({ data: { repository } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
`;

const page = (repo: string, extra = '') => `---\nrepo: "${repo}"\nname: "x"\n${extra}---\n\nbody\n`;

function fixture(t: { after(fn: () => void): void }, queue: string[], opts: { promoted?: string[] } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'collect-pending-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(REPO, 'scripts'), join(dir, 'scripts'), { recursive: true });
  symlinkSync(join(REPO, 'node_modules'), join(dir, 'node_modules'));
  mkdirSync(join(dir, 'src/content/projects'), { recursive: true });
  mkdirSync(join(dir, 'data'));
  const json = (name: string, value: unknown) => writeFileSync(join(dir, 'data', name), JSON.stringify(value, null, 2));
  cpSync(join(REPO, 'data/discovery.config.json'), join(dir, 'data/discovery.config.json'));
  json('promoted.json', [
    ...(opts.promoted ?? queue).map(repo => ({ repo, until: '2999-01-01' })),
    { repo: 'old/expired', until: '2020-01-01' },
  ]);
  json('bsky-queue.json', queue.map((repo, i) => ({ repo, issue: i + 1, submitter: 'someone', since: '2026-12-29' })));
  json('posted.json', []);
  json('discovered.json', { candidates: ['found/nightly'] });
  json('history.json', { '2026-W52': {} });
  json('latest.json', { collectedAt: '2026-12-29T04:00:00.000Z', projects: [
    { repo: 'found/nightly', name: 'nightly', hasPage: true }, { repo: 'other/seen', name: 'seen', hasPage: true },
  ] });
  json('first-issues.json', { collectedAt: '2026-12-29T04:00:00.000Z', projects: [
    { repo: 'other/seen', slug: 'other--seen', lastCommitAt: '', signals: { outsidePRsMerged: 9 }, goodFirstIssueCount: 9, issues: [] },
  ] });
  json('translations.json', { 'other/seen': { hash: translationHash({ description: 'x', body: 'y' }), lang: 'zh', description: 'x', body: 'y' } });
  writeFileSync(join(dir, 'src/content/projects/found--nightly.md'), page('found/nightly'));
  writeFileSync(join(dir, 'src/content/projects/other--seen.md'), page('other/seen'));
  writeFileSync(join(dir, 'mock.mjs'), MOCK);
  writeFileSync(join(dir, 'calls'), '');

  const files = () => Object.fromEntries(['data', 'src/content/projects'].flatMap(d =>
    readdirSync(join(dir, d)).map(f => [`${d}/${f}`, readFileSync(join(dir, d, f), 'utf8')])));
  return {
    dir, files,
    read: (f: string) => JSON.parse(readFileSync(join(dir, 'data', f), 'utf8')),
    calls: () => readFileSync(join(dir, 'calls'), 'utf8').split('\n').filter(Boolean),
    run: () => {
      const r = spawnSync(process.execPath, ['--import', './mock.mjs', 'scripts/collect.ts', '--pending'], {
        cwd: dir, encoding: 'utf8',
        env: { PATH: process.env.PATH, HOME: process.env.HOME, GITHUB_TOKEN: 'x', CALLS: join(dir, 'calls') },
      });
      assert.equal(r.status, 0, r.stdout + r.stderr);
    },
  };
}

test('adds the queued submissions and leaves the rest of the night alone', t => {
  const f = fixture(t, ['new/one', 'new/two']);
  const before = f.files();
  f.run();
  const after = f.files();

  assert.deepEqual(f.calls(), ['new/one', 'new/two']);
  const touched = Object.keys(after).filter(k => after[k] !== before[k]).sort();
  assert.deepEqual(touched, [
    'data/first-issues.json', 'data/latest.json',
    'src/content/projects/new--one.md', 'src/content/projects/new--two.md',
  ]);
  const latest = f.read('latest.json');
  assert.equal(latest.collectedAt, '2026-12-29T04:00:00.000Z');
  assert.deepEqual(latest.projects.map((p: { repo: string }) => p.repo), ['found/nightly', 'other/seen', 'new/one', 'new/two']);
  assert.ok(latest.projects.every((p: { hasPage: boolean }) => p.hasPage));
  assert.deepEqual(f.read('first-issues.json').projects.map((p: { repo: string }) => p.repo), ['other/seen', 'new/one', 'new/two']);
  assert.ok(f.read('translations.json')['other/seen']);
});

test('a second run finds nothing pending: no GitHub calls, no changes', t => {
  const f = fixture(t, ['new/one']);
  f.run();
  const before = f.files();
  f.run();
  assert.deepEqual(f.files(), before);
  assert.equal(f.calls().length, 1);
});

test('a project that already had a page through discovery is redone as promoted', t => {
  const f = fixture(t, ['Found/Nightly']);
  f.run();
  assert.match(readFileSync(join(f.dir, 'src/content/projects/found--nightly.md'), 'utf8'), /^promoted: true$/m);
  const same = f.read('latest.json').projects.filter((p: { repo: string }) => p.repo.toLowerCase() === 'found/nightly');
  assert.equal(same.length, 1);
  assert.equal(same[0].promoted, true);
  f.run();
  assert.equal(f.calls().length, 1);
});

test('a page whose promotion expired is not redone on every run', t => {
  const f = fixture(t, ['found/nightly'], { promoted: [] });
  f.run();
  assert.deepEqual(f.calls(), []);
});

test('repos that cannot have a card change nothing, and never delete a page', t => {
  const f = fixture(t, ['gone/repo', 'forker/repo']);
  writeFileSync(join(f.dir, 'src/content/projects/gone--repo.md'), page('gone/repo'));
  const before = f.files();
  f.run();
  assert.deepEqual(f.files(), before);
  assert.ok(existsSync(join(f.dir, 'src/content/projects/gone--repo.md')));
});

test('a project GitHub did not answer for keeps everything it had', t => {
  const f = fixture(t, ['other/seen']); // has a page and a first-issues entry, not promoted yet
  const before = f.files();
  f.run();
  assert.ok(f.calls().length > 1, 'it was retried');
  assert.deepEqual(f.files(), before);
});

test('a readme.md and a license under another name count like the usual ones', t => {
  const f = fixture(t, ['lower/case']);
  f.run();
  const page = readFileSync(join(f.dir, 'src/content/projects/lower--case.md'), 'utf8');
  assert.match(page, /^readmeQualityOk: true$/m);
  assert.match(page, /^tags: .*"hidden_gem"/m);
  assert.match(page, /This tool reads a folder of notes/);
});
