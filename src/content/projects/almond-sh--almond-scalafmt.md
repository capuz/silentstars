---
repo: "almond-sh/almond-scalafmt"
name: "almond-scalafmt"
description: "Scalafmt extension for almond"
readmeQualityOk: true
url: "https://github.com/almond-sh/almond-scalafmt"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["jupyterlab", "scala", "scalafmt", "almond", "formatter"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2020-09-29T13:39:03Z"
lastCommitAt: "2026-12-09T17:14:10Z"
lastReleaseAt: "2026-10-02T23:34:20Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 71
maintainers: ["alexarchambault", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4a1c27476a82fe04223c262d3b9e1724b09cba85229539a6c0120361ed822d25/almond-sh/almond-scalafmt"
---

# almond-scalafmt

JupyterLab extension to format the code cells of [almond](https://almond.sh) Scala notebooks with [scalafmt](https://scalameta.org/scalafmt).

## Requirements

- JupyterLab >= `4.0`
- [almond](https://github.com/almond-sh/almond) >= `0.15.0` with scalafmt enabled (enabled by default; disabled when installing the kernel with `--scalafmt=false`)

## Install

```bash
pip install almond-scalafmt
```

No JupyterLab rebuild (nor Node.js) is needed: the extension ships prebuilt.

## Usage

### Commands

When a Scala notebook is active in the main area, this extension provides two commands under the **Scala** category of the command palette (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd>, or <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> on macOS; search for `scalafmt`):
