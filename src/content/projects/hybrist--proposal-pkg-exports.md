---
repo: "hybrist/proposal-pkg-exports"
name: "proposal-pkg-exports"
description: "Proposal for Bare Module Specifier Resolution in node.js"
readmeQualityOk: true
url: "https://github.com/hybrist/proposal-pkg-exports"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 135
forks: 8
openIssues: 1
closedIssues: 31
watchers: 15
contributors: 6
recentReleases: 0
createdAt: "2018-11-06T21:53:52Z"
lastCommitAt: "2026-12-16T16:43:53Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 23
maintainers: ["hybrist"]
openGraphImageUrl: "https://opengraph.githubassets.com/b62d452197670d6fc28d940d93e4c2fce54abe705227304ecd6c60fc140fec4e/hybrist/proposal-pkg-exports"
---

# Bare Module Specifier Resolution in node.js

**Contributors:** Guy Bedford, Geoffrey Booth, Jan Krems, Saleh Abdel Motaal

## Motivating Examples

* A package (`react-dom`) has a dedicated entrypoint `react-dom/server` for code that isn't compatible with a browser environment.
* A package (`angular`) exposes multiple independent APIs, modeled via import paths like `angular/common/http`.
* A package (`lodash`) allows to import individual functions, e.g. `lodash/map`.
* A package is exclusively exposing an ESM interface.
* A package is exclusively exposing a CJS interface.
* A package is exposing both an ESM and a CJS interface.
* A project wants to mix both ESM and CJS code, with CJS running as part of the ESM module graph.
* A package wants to expose multiple entrypoints as its public API without leaking internal directory structure.
* A package wants to reference an internally aliased subpath, without exposing it publicly.
* A package wants to polyfill a builtin module and handle this through a package fallback mechanism like import maps.
