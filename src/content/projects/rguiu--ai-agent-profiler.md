---
repo: "rguiu/ai-agent-profiler"
name: "ai-agent-profiler"
description: "Local-first, read-only profiler for AI coding agents."
readmeQualityOk: true
url: "https://github.com/rguiu/ai-agent-profiler"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
stars: 10
forks: 2
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-07-05T18:29:24Z"
lastCommitAt: "2026-12-06T12:27:36Z"
lastReleaseAt: "2026-12-06T12:27:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 36
maintainers: ["rguiu"]
openGraphImageUrl: "https://opengraph.githubassets.com/fdbad9c09c9b04e9ec5ebb0901502b2812b140bc44912d121df5a5f2f7bf8e35/rguiu/ai-agent-profiler"
---

# AI Agent Profiler

A **local-first profiler for AI coding agents**. Point an agent at the proxy, use it
normally, and get raw traces, token/cost accounting, session health, and concrete fixes —
without sending prompts or keys anywhere.

It is a **performance profiler**, not an observability platform, not a gateway. See
[`VISION.md`](https://github.com/rguiu/ai-agent-profiler/blob/main/VISION.md).

**Live demo:** <https://rguiu.github.io/ai-agent-profiler/> — sample sessions, no install.

## Quick start

```bash
npm install -g ai-agent-profiler

aap demo               # synthetic sessions: see the reports, no agent needed
aap install            # seed ~/.aap/config.toml and ~/.aap/data/
aap serve              # terminal 1: proxy + read API
aap route --write      # once: point claude/opencode/pi at the proxy
claude                 # terminal 2: use the agent normally
```

`aap demo` never touches your real data — it seeds `~/.aap/demo/` with two
synthetic sessions and prints the `AAP_CONFIG` commands to explore them.

Open **<http://localhost:8080/ui>**.
