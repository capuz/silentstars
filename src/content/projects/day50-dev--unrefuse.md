---
repo: "day50-dev/unrefuse"
name: "unrefuse"
description: "Pi, Claude Code and OpenCode plugin that automates switching when you hit refusals, with an optional confirmation."
readmeQualityOk: true
url: "https://github.com/day50-dev/unrefuse"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-22T02:52:26Z"
lastCommitAt: "2026-12-22T08:53:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 19
maintainers: ["kristopolous"]
openGraphImageUrl: "https://opengraph.githubassets.com/b457bd61ab15d3845b8fa311905122451718d184186b0d6ab383d95bd2840db7/day50-dev/unrefuse"
---

# unrefuse

Your model said no. Ask another one.

unrefuse spots refusals, asks where to retry, and reruns the turn there. It works in **pi**, **opencode**, and **Claude Code**.

## Install

**pi**
```sh
pi install git:github.com/day50-dev/unrefuse
```

**opencode** (2.6+)
```sh
opencode plugin add github:day50-dev/unrefuse
```

**Claude Code**
```sh
claude plugin install unrefuse --marketplace day50-dev/unrefuse
```

Claude Code only talks to Anthropic, and already offers its own Opus 5.6 → 5.5 fallback. When that's declined or refused too, you get a toast and `/elsewhere`, which sends the request to OpenRouter, DeepSeek, OpenAI, or any OpenAI-compatible URL (`OPENROUTER_API_KEY`, `DEEPSEEK_API_KEY`, `OPENAI_API_KEY`, or `UNREFUSE_BASE_URL` + `UNREFUSE_MODEL`). The other model answers without tools. `/elsewhere openrouter/qwen/qwen3-coder` picks a model.

pi and opencode need no config. They offer every model you already have.
