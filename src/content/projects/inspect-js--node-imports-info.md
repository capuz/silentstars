---
repo: "inspect-js/node-imports-info"
name: "node-imports-info"
description: "Info about node `imports` field support: version ranges, categories, etc."
readmeQualityOk: true
url: "https://github.com/inspect-js/node-imports-info"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-20T05:35:05Z"
lastCommitAt: "2026-12-22T20:17:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 52
undervaluedScore: 17
maintainers: ["ljharb"]
openGraphImageUrl: "https://opengraph.githubassets.com/23d525c18221ce970d0f2091873549769c0a60497cac87355f7a0c4f88d8cd71/inspect-js/node-imports-info"
fundingLinks: ["GITHUB:https://github.com/ljharb", "TIDELIFT:https://tidelift.com/funding/github/npm/node-imports-info"]
---

# node-imports-info <sup>[][package-url]</sup>

Info about node `imports` field support: version ranges, categories, etc.

The `imports` field (subpath imports, with specifiers prefixed by `#`) shares most of its resolution behavior with the `exports` field, but its features arrived on a different timeline. This package tracks `imports`-specific syntax support; for `exports`, see [`node-exports-info`](https://www.npmjs.com/package/node-exports-info).

`imports` resolution also uses conditions (`node`, `node-addons`, `require`, `import`, `module-sync`, `default`); these are field-agnostic, so `getConditionsForCategory`/`getCategoryInfo` share their implementation (in [`node-package-field-info`](https://www.npmjs.com/package/node-package-field-info)) with [`node-exports-info`](https://www.npmjs.com/package/node-exports-info).
