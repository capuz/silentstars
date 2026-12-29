---
repo: "ychampion/ystack"
name: "ystack"
description: "The power-user stack for AI coding agents: mods, skills, subagents and setup for Claude Code, Codex and OpenCode. Your rules enforced as code, not hoped for in a prompt; long sessions that stay fast and cheap. One-line install, growing every week."
readmeQualityOk: true
url: "https://github.com/ychampion/ystack"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [62, 22]
topics: ["agent-skills", "agentic-coding", "ai-agents", "ai-coding", "anthropic", "claude", "claude-code", "claude-code-hooks", "claude-code-mods", "claude-code-plugins"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-11-06T00:16:28Z"
lastCommitAt: "2026-12-29T13:40:17Z"
lastReleaseAt: "2026-12-23T00:44:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 43
maintainers: ["ychampion"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ace44831a7854db0d2254cf8e7492d7dcd91f0f5b5a4ad74a5f3e107dcfacf4/ychampion/ystack"
---

# ystack

**Make your Claude Code limit last longer. See how much on your own logs first.**

```text
/plugin install ystack-stats --marketplace ychampion/ystack
/reload-plugins
/ystack-stats
```

It reads the last 14 days of Claude Code logs on your machine and shows what the same work would have used with ystack. Nothing leaves your machine and your setup stays as it is.

Then turn it on:

```text
/plugin install ystack-core --marketplace ychampion/ystack
```

| What uses up your limit | What ystack does |
| --- | --- |
| Every call sends tools and skills you rarely use | `prompt-diet` lists them by name and loads them when they're needed. On one setup a call went from 59.2k tokens to 48.7k |
| A long chat is sent again on every turn | `context-meter` swaps it for a short handoff note when a phase of work is done |
| Easy subagent work runs at high effort | `model-router` gives each task the model and effort it needs |
| Long build and test logs | `output-diet` keeps the errors, shortens the rest and saves the full log |
| An agent repeats the same failing step | `loop-breaker` stops it and leaves you the decision |
