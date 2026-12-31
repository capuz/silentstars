import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { breadcrumbs, projectSource, siteGraph, toJsonLd } from '../src/lib/structured-data.ts';

const SITE = 'https://silentstars.dev/';

test('siteGraph names the site and links it to its publisher', () => {
  const [site, org] = siteGraph(SITE);
  assert.equal(site['@type'], 'WebSite');
  assert.equal(site.name, 'SilentStars');
  assert.equal(site.url, SITE);
  assert.equal(org['@type'], 'Organization');
  assert.equal(site.publisher['@id'], org['@id']);
});

test('the Organization logo exists and meets the 112x112 minimum', () => {
  const { logo } = siteGraph(SITE)[1];
  assert.ok(logo.startsWith(SITE));
  const png = readFileSync(new URL(`../public/${logo.slice(SITE.length)}`, import.meta.url));
  assert.ok(png.readUInt32BE(16) >= 112, 'width');
  assert.ok(png.readUInt32BE(20) >= 112, 'height');
});

test('breadcrumbs numbers the items and makes their URLs absolute', () => {
  const { itemListElement } = breadcrumbs(SITE, [['Directory', 'projects/'], ['foo', 'projects/a--foo/']]);
  assert.deepEqual(itemListElement, [
    { '@type': 'ListItem', position: 1, name: 'Directory', item: `${SITE}projects/` },
    { '@type': 'ListItem', position: 2, name: 'foo', item: `${SITE}projects/a--foo/` },
  ]);
});

const project = {
  name: 'foo', description: 'A tool', url: 'https://github.com/a/foo', language: 'Go',
  topics: ['cli'], createdAt: '2024-01-02T00:00:00Z', lastCommitAt: '2026-12-01T00:00:00Z',
};

test('projectSource describes the repository', () => {
  assert.deepEqual(projectSource(project), {
    '@type': 'SoftwareSourceCode',
    name: 'foo',
    description: 'A tool',
    codeRepository: 'https://github.com/a/foo',
    programmingLanguage: 'Go',
    keywords: ['cli'],
    dateCreated: '2024-01-02T00:00:00Z',
    dateModified: '2026-12-01T00:00:00Z',
  });
});

test('projectSource leaves out what the project does not have', () => {
  const json = JSON.parse(toJsonLd(projectSource({ ...project, description: '', language: undefined, topics: [] })))['@graph'][0];
  assert.equal(json.name, 'foo');
  for (const key of ['description', 'programmingLanguage', 'keywords']) assert.ok(!(key in json), key);
});

test('toJsonLd cannot be closed by a third-party description', () => {
  const description = '</script><script>alert(1)</script><!--';
  const out = toJsonLd(projectSource({ ...project, description }));
  assert.ok(!out.includes('<'));
  assert.equal(JSON.parse(out)['@graph'][0].description, description);
});

test('toJsonLd puts several nodes under one context', () => {
  const json = JSON.parse(toJsonLd(breadcrumbs(SITE, []), projectSource(project)));
  assert.equal(json['@context'], 'https://schema.org');
  assert.deepEqual(json['@graph'].map((n: { '@type': string }) => n['@type']), ['BreadcrumbList', 'SoftwareSourceCode']);
});
