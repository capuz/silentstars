---
repo: "cablate/model-relay"
name: "model-relay"
description: "Per-window model switcher, subagent router, and automatic 429 failover for Claude Code — switch any window with /provider, delegate subagents across models, and keep Remote Control & statuslines working."
readmeQualityOk: true
url: "https://github.com/cablate/model-relay"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [68, 32]
topics: ["anthropic", "claude-code", "deepseek", "failover", "gemini", "glm", "llm-router"]
stars: 118
forks: 10
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-10-17T13:59:47Z"
lastCommitAt: "2026-12-15T15:10:53Z"
lastReleaseAt: "2026-10-24T15:20:43Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 27
maintainers: ["cablate", "Nanako0129"]
openGraphImageUrl: "https://opengraph.githubassets.com/110eaf4a510ed32b989cec761393cf3f4a190d9ba10f3f8556bd06c2d7d65604/cablate/model-relay"
---

## Why

Claude Code binds model settings globally across every terminal window. `model-relay` runs a lightweight router on localhost (`127.0.0.1:8950`) so each window and subagent can use the model you want—with zero external cloud proxies.

| When… | Without `model-relay` | With `model-relay` |
|---|---|---|
| You want to switch just one window to another model | Editing `settings.json` switches every open terminal at once | Type `/provider` to switch only the current window from the panel above your prompt (and write its active model to `model-relay-status/<session id>` for your statusline) |
| You want `haiku` or a specific subagent on another model | Changing global env vars forces your main Opus/Sonnet chat onto that endpoint too | `/provider alias haiku <name>` offloads `haiku` globally, or `model-relay:<name>` spawns a one-off subagent on that provider with all tools intact |
| Claude hits a 5-hour usage limit (HTTP 429) or a provider hiccups | Your turn fails mid-task until quota resets | Automatic retries and `failover.chain` hand the request to your backup provider and pin only that window while new windows return to Claude after cooldown |
