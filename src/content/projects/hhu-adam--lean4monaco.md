---
repo: "hhu-adam/lean4monaco"
name: "lean4monaco"
description: "Browser support for Lean using a monaco editor."
readmeQualityOk: true
url: "https://github.com/hhu-adam/lean4monaco"
homepage: "https://www.npmjs.com/package/lean4monaco"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
stars: 17
forks: 8
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2024-07-29T13:12:39Z"
lastCommitAt: "2026-12-06T12:27:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 78
undervaluedScore: 49
maintainers: ["joneugster", "robsimmons"]
openGraphImageUrl: "https://opengraph.githubassets.com/83d6da2f7d155bfd1d702c579958acb09f951e88cd1a16df161e12ddceade890/hhu-adam/lean4monaco"
---

# Lean 4 Monaco

Provides browser support for running Lean in a Monaco editor.

This package uses the [VSCode extension
"Lean 4"](https://marketplace.visualstudio.com/items?itemName=leanprover.lean4) and the
[Lean Infoview](https://www.npmjs.com/package/@leanprover/infoview).

## Usage

Install this package in your npm project.

```
npm install lean4monaco
```

The package contains two main classes: `LeanMonaco` and `LeanMonacoEditor`. The
class `LeanMonaco` can only have exactly one active instance and arranges the
correct setup of the Monaco Services and the VSCode API. When it is started,
one or more editors can be created using `LeanMonacoEditor`. Here is an example
how to use the classes using React:
