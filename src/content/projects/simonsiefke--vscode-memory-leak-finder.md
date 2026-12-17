---
repo: "SimonSiefke/vscode-memory-leak-finder"
name: "vscode-memory-leak-finder"
description: "Find memory leaks in VS Code"
readmeQualityOk: true
url: "https://github.com/SimonSiefke/vscode-memory-leak-finder"
homepage: "https://simonsiefke.github.io/vscode-memory-leak-finder/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["memory-leak", "vscode"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2022-04-18T06:58:27Z"
lastCommitAt: "2026-12-17T11:25:23Z"
lastReleaseAt: "2023-08-12T15:28:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 70
maintainers: ["SimonSiefke"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fdf64c9f37a812bce23adcb9aa463e0616b54faf3bd8f58f3c04dc31ede2495/SimonSiefke/vscode-memory-leak-finder"
---

# VSCode Memory Leak Finder

Find memory leaks in vscode to improve robustness and performance.

See the [`docs` package documentation](https://github.com/SimonSiefke/vscode-memory-leak-finder/blob/HEAD/packages/docs/README.md) for the full
documentation index.

### Large Performance Measure

See the [`large-benchmark` package documentation](https://github.com/SimonSiefke/vscode-memory-leak-finder/blob/HEAD/packages/large-benchmark/README.md)
for workflow usage, benchmark coverage, requirements, and local examples.

## Quickstart

```sh
git clone git@github.com:SimonSiefke/vscode-memory-leak-finder.git &&
cd vscode-memory-leak-finder &&
npm run install:ci &&
npm run e2e
```

## Electron e2e tests

Measure a standalone Electron app's main process, with a cached runtime and workspace:

```sh
npm run e2e:electron -- --only window-open-close --measure named-function-count3 --runs 5 --check-leaks
```

See [Electron e2e documentation](https://github.com/SimonSiefke/vscode-memory-leak-finder/blob/HEAD/packages/electron-e2e/README.md) for cache behavior,
process verification, results, and adding scenarios.
