---
repo: "victorGPT/loomr"
name: "loomr"
description: "The best Mod & Layout for Herdr Core — an OS-grade control plane for autonomous coding agents. Code is the law."
readmeQualityOk: true
url: "https://github.com/victorGPT/loomr"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["herdr-layout"]
stars: 73
forks: 6
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-12-09T14:09:33Z"
lastCommitAt: "2026-12-22T20:14:57Z"
lastReleaseAt: "2026-12-22T12:36:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["victorGPT", "marcuslannister"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2b03e11bb8e43509d4ca39412e2fdbdebc5a99d3d6ed5ad5bfea37f96722c97/victorGPT/loomr"
---

## See Loomr in action

## Quickstart (3 minutes)

**Option A — Let your agent install it.** Paste into Claude Code, Codex, Antigravity (`agy`), or Pi:

```text
Install Loomr on this machine, step by step. If a step fails or prints "refuse:", stop and show me the output.
1. Check `hc --version` and `bun --version`. If missing: install hc via `curl -fsSL https://releases.herdr.dev/core/install.sh | sh`, bun from https://bun.sh, and remind me to grab the Herdr desktop app from https://herdr.dev if I want the desktop layout.
2. Clone https://github.com/victorGPT/loomr.git into ~/loomr (or `git pull --ff-only` if already cloned) and run `./install.sh` there.
3. Ensure ~/.local/bin is on PATH, run `loomr config`, and tell me the Lead/worker agent and model. If the worker model is unset, ask me which model I want and run `loomr config set worker.model <model>`.
4. Do not start the Lead yourself. Give me the exact command to run in a Herdr terminal: `cd <my repo> && loomr lead` (with --agent only if I want a non-default CLI).
```
