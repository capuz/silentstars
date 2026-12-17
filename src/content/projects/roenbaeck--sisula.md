---
repo: "Roenbaeck/sisula"
name: "sisula"
description: "sisula, short for \"simple substitution language\", is a language for producing text output from XML input."
readmeQualityOk: true
url: "https://github.com/Roenbaeck/sisula"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
stars: 27
forks: 9
openIssues: 1
closedIssues: 1
watchers: 4
contributors: 5
recentReleases: 4
createdAt: "2014-07-07T07:14:18Z"
lastCommitAt: "2026-12-17T10:23:48Z"
lastReleaseAt: "2026-12-10T10:11:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 63
maintainers: ["lars-ronnback", "Lars-AMF", "Roenbaeck"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b3bfe7f2464158e1039aa2b04113ac72ec4a1260ff059049206884d7f495f30/Roenbaeck/sisula"
---

sisula
======

sisula, short for "simple substitution language", is a small template language for producing text, typically SQL, from structured data.

This repository holds the **core engine**: one renderer, one language reference and one set of conformance fixtures that every host implementation is checked against.

| Path | Contents |
|---|---|
| `core/sisula.js` | The renderer. Plain ES5, no dependencies, no `eval`. `sisulate(template, bindingsJson)` returns the rendered text. |
| `docs/LANGUAGE.md` | The language reference. |
| `tests/fixtures/*.json` | Conformance cases: `{ name, template, bindings, expected }`. Language-neutral, so other implementations can run them too. |
| `tests/run.js` | Runs the fixtures with Node: `node tests/run.js`. |
| `tests/run.ps1` | Runs the fixtures with Jint, where Node is not installed: `powershell -File tests\run.ps1`. |
