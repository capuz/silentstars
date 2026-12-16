---
repo: "NeverBlink-OSS/linkml-scala-action"
name: "linkml-scala-action"
description: "GitHub Action for validating and converting LinkML models"
readmeQualityOk: true
url: "https://github.com/NeverBlink-OSS/linkml-scala-action"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-07-20T12:54:46Z"
lastCommitAt: "2026-12-16T16:23:20Z"
lastReleaseAt: "2026-09-01T08:34:54Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 42
maintainers: ["github-actions[bot]", "Ostrzyciel", "plokhotnyuk"]
openGraphImageUrl: "https://opengraph.githubassets.com/b497c83a4a2f9496701c16be2217fbe1e49228aa6aa94c2116d003369127f464/NeverBlink-OSS/linkml-scala-action"
---

# linkml-scala-action

A GitHub Action to **validate**, **generate from** and **import into** [LinkML](https://linkml.ohi.dev) schemas in CI, powered by [ohi LinkML](https://github.com/NeverBlink-OSS/ohi) (formerly linkml-scala).

- 🚀 **Pure Node.js** – no Docker, no JVM, no Python, no binary download. Uses the [`@neverblink/linkml`](https://www.npmjs.com/package/@neverblink/linkml) npm package.
- 🖥️ **Runs everywhere** – Linux, macOS, and Windows runners.
- 🏷️ **Inline annotations** – schema problems posted as GitHub annotations (on the PR "Files changed" tab and the check summary), pinned to a line and column when the engine reports one.
- ⚡ **Fast** – validating a schema is a few milliseconds after Node starts up.

## Quick start

Validate every schema in your repo on each push:

```yaml
name: linkml
on: [push, pull_request]
jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: NeverBlink-OSS/linkml-scala-action@v0.19.2
        with:
          files: "schemas/**/*.yaml"
```

Generate JSON Schema and commit/upload it as an artifact:
