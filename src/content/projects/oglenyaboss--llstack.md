---
repo: "oglenyaboss/llstack"
name: "llstack"
description: "How I work with coding agents: agents write the code, a script decides when a task is done. Cheap models execute, one model leads, review depth follows risk."
readmeQualityOk: true
url: "https://github.com/oglenyaboss/llstack"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 10
forks: 2
openIssues: 23
closedIssues: 36
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-14T08:48:28Z"
lastCommitAt: "2026-12-20T14:56:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 92
undervaluedScore: 47
maintainers: ["oglenyaboss"]
openGraphImageUrl: "https://opengraph.githubassets.com/42108eb521252befcec4f0a94d27c8d3577bc66fefcc2660ee27bf8c1d4598a9/oglenyaboss/llstack"
---

```text
 ██╗     ██╗     ███████╗████████╗ █████╗  ██████╗██╗  ██╗
 ██║     ██║     ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝
 ██║     ██║     ███████╗   ██║   ███████║██║     █████╔╝
 ██║     ██║     ╚════██║   ██║   ██╔══██║██║     ██╔═██╗
 ███████╗███████╗███████║   ██║   ██║  ██║╚██████╗██║  ██╗
 ╚══════╝╚══════╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
```

**How I raise the level of abstraction when coding with agents.** I own the specs, product decisions, acceptance and retrospectives. A strong model leads and verifies, cheap models write the code, and every step checks the previous one before it moves on.

This started from a budget and rate-limit problem. I work on several projects at once and burn a lot of tokens, so running a frontier model on every edit eats through subscription limits fast. Sending implementation work to cheap models keeps the strong model for planning, review and hard calls. That exposed the real problem: cheap models guess, skip edge cases, and report "done" when tests do not even exercise the change. Everything here grew out of catching those failures automatically while keeping control in my hands.
