---
repo: "cantidio/node-github-pages"
name: "node-github-pages"
description: "Tool for publishing gh-pages"
readmeQualityOk: true
url: "https://github.com/cantidio/node-github-pages"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [73, 27]
topics: ["github-page", "gh-pages", "ci", "tools", "deploy"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 16
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2016-03-23T04:43:44Z"
lastCommitAt: "2026-12-27T07:46:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 45
maintainers: ["cantidio"]
openGraphImageUrl: "https://opengraph.githubassets.com/e20606d0c850967197adba2194dfbeb4f1fd2968469ab24c9a1e5598c2612ab5/cantidio/node-github-pages"
---

# github-pages

Publish a prebuilt directory to a GitHub Pages branch from your terminal,
an external CI runner or Node.js. The tool uses the GitHub API directly.
Your build directory needs no Git installation, checkout or package.json.

**Use version 4.0.0 for these examples.** Version 3.0.2 ignores unknown
flags and can replace the entire branch even with `--dry-run`, `--diff` or
`--dest`. See [migration from v3](https://github.com/cantidio/node-github-pages/blob/HEAD/docs/migration.md) before switching.

## Publish a local folder

Start with Node.js 22 or newer, a trusted `dist/` containing `index.html`
and an initialized GitHub repository. Use a dedicated publishing branch.
Generated files may be public even when the source is private.

Install the pinned package outside your site using a POSIX shell.
If 4.0.0 is not yet available on npm, use the
[local archive instructions](https://github.com/cantidio/node-github-pages/blob/HEAD/docs/releasing.md#test-the-local-archive)
instead. Never substitute an older version.
