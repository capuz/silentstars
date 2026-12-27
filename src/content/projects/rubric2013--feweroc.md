---
repo: "RUBRIC2013/FewerOC"
name: "FewerOC"
description: "Token-economy plugin for OpenCode"
readmeQualityOk: true
url: "https://github.com/RUBRIC2013/FewerOC"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["ai-coding-agent", "context-compression", "context-management", "developer-tools", "llm", "opencode", "opencode-plugin", "opencode-v2", "token-optimization"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-12-24T03:47:37Z"
lastCommitAt: "2026-12-27T18:27:30Z"
lastReleaseAt: "2026-12-24T04:02:44Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 69
undervaluedScore: 24
maintainers: ["RUBRIC2013"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1509569213/34a21378-6e0e-4f72-a382-3b18c6c049fe"
---

# FewerOC — Spend fewer tokens. Get more out of OpenCode.

**FewerOC trims redundant old tool output from each OpenCode request — logs,
superseded reads, bulky JSON, duplicate results — so you stop paying to re-send
context the model has already seen.** One file, zero config, no telemetry, no
auxiliary model calls.

**Free for personal and commercial use · No telemetry · OpenCode V2**

## Install in one command

```sh
opencode plugin add feweroc
```

Run `/reload` if OpenCode is already open. Prefer a single file? [Download
`feweroc.js` v1.5.7](https://github.com/RUBRIC2013/FewerOC/releases/download/v1.5.7/feweroc.js),
copy it to `.opencode/plugins/feweroc.js`, and `/reload`. Manual install and
checksum steps are in [INSTALL.md](https://github.com/RUBRIC2013/FewerOC/blob/HEAD/INSTALL.md).

This repository also carries an example/auto-load copy at
`.opencode/plugins/feweroc.js` (byte-identical to the release file) with a
minimal `.opencode/opencode.jsonc`, so opening this repo in OpenCode loads
FewerOC locally. If you clone the repo for development, delete or ignore that
copy if you also use the npm install — run only one install method per profile.
