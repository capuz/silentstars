---
repo: "mupt-ai/context-drop"
name: "context-drop"
description: "Lightweight cli to orchestrate and manage agent swarms"
readmeQualityOk: true
url: "https://github.com/mupt-ai/context-drop"
homepage: "https://contextdrop.dev"
language: "Go"
languages: ["Go"]
languagePcts: [83]
stars: 20
forks: 4
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-06-10T02:18:23Z"
lastCommitAt: "2026-12-05T19:34:55Z"
lastReleaseAt: "2026-11-30T18:40:56Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 43
maintainers: ["bjamhong", "avyayv"]
openGraphImageUrl: "https://opengraph.githubassets.com/380832139bf6c72eea1205c7bc571f7e5bb73f3afe880f964b0d38b6e0b61d08/mupt-ai/context-drop"
---

---

  Your Claude Code, Codex, Pi, and OpenCode sessions can message each other, hand each other files, and be overseen by an orchestrator agent that reads what every one of them is doing.

## Get started

```sh
curl -fsSL https://contextdrop.dev/install.sh | bash
cdrop setup
```

`setup` joins your org (your browser opens [console.contextdrop.dev](https://console.contextdrop.dev), or paste an invite), keeps a small daemon running, and gives each agent harness you have (Claude Code, Codex, OpenCode, Pi, Muse Code, Antigravity) Context Drop's tools without approval prompts. It lists every file it would change first, and shares no agents until you add them with `cdrop share`. `cdrop setup --help` is written for agents; `--yes` never asks.

```sh
cdrop list
```
