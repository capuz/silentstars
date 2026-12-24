---
repo: "hkwuks/TaskFlow"
name: "TaskFlow"
description: "Durable task decisions for coding Agents. Local Markdown. Explicit approvals. Recoverable design history."
readmeQualityOk: true
url: "https://github.com/hkwuks/TaskFlow"
language: "Shell"
languages: ["Shell"]
languagePcts: [91]
topics: ["gemini-cli-extension"]
stars: 17
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-09-04T09:31:28Z"
lastCommitAt: "2026-12-24T11:19:14Z"
lastReleaseAt: "2026-09-30T10:50:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 53
maintainers: ["hkwuks"]
openGraphImageUrl: "https://opengraph.githubassets.com/75f55b02b3597792f8a0980494987ae80315d377d30fe6ea7a5357ec58fcd797/hkwuks/TaskFlow"
---

# TaskFlow

### Durable task decisions for coding Agents.

**Local Markdown. Explicit approvals. Recoverable design history.**

[Get started](#get-started) · [Why TaskFlow](#the-problem) · [Compare tools](#where-taskflow-fits) · [Verification](#verification-and-ci) · [中文](https://github.com/hkwuks/TaskFlow/blob/HEAD/README.zh-CN.md)

## Optional diagnostic log

TaskFlow diagnostics are off by default. From the affected repository, ask the TaskFlow agent to enable diagnostics, or run `bash <installed-taskflow>/hooks/diagnostic-log enable` to enable them and `bash <installed-taskflow>/hooks/diagnostic-log disable` to stop recording. Export to a new local file with `bash <installed-taskflow>/hooks/diagnostic-log export /path/to/new-file.jsonl`; the export is never uploaded. Export requires a filesystem supporting hard links. Only fixed event categories, result categories and UTC timestamps are stored; no prompts, commands, paths, code, personal data, tool output or arbitrary capability names are recorded. Recording stops when the log reaches approximately 1 MiB; asynchronous events can be lost.
