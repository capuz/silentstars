---
repo: "trozzelle/omp-antigravity-bridge"
name: "omp-antigravity-bridge"
description: "OMP (oh-my-pi) port of pi-antigravity-bridge: Gemini via the official agy CLI, tracking upstream with a small compatibility patch stack"
readmeQualityOk: true
url: "https://github.com/trozzelle/omp-antigravity-bridge"
homepage: "https://github.com/trozzelle/omp-antigravity-bridge/blob/main/docs/OMP.md"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["acp", "antigravity", "gemini", "oh-my-pi", "omp", "omp-plugin", "pi-package"]
stars: 12
forks: 0
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-11-21T23:22:43Z"
lastCommitAt: "2026-12-15T15:07:56Z"
lastReleaseAt: "2026-11-28T02:42:26Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 55
maintainers: ["EstebanForge", "trozzelle", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b237bd8ed7af01cc95abde10ce9b6b4b94756405ca622c96666c041d0481bdd5/trozzelle/omp-antigravity-bridge"
---

# omp-antigravity-bridge

Use Gemini models in [OMP (oh-my-pi)](https://github.com/can1357/oh-my-pi) through Google's official Antigravity CLI (`agy`), on your Antigravity subscription.

The plugin adds:

- `antigravity/gemini-*` models in `/model`, with streaming and multi-turn conversations.
- A tool bridge, so agy can call your OMP tools: extensions, MCP servers and other `Ask*` delegation tools.
- The `AskAntigravity` tool, so any model can put a one-off question to Gemini.
- An optional approval gate in front of the commands agy runs and the files it writes.

This is an OMP port of [`@estebanforge/pi-antigravity-bridge`](https://github.com/EstebanForge/pi-extensions/tree/main/packages/pi-antigravity-bridge) for [pi](https://github.com/earendil-works/pi). It tracks upstream and adds OMP compatibility fixes plus improvements to how the bridge works under OMP. [docs/OMP.md](https://github.com/trozzelle/omp-antigravity-bridge/blob/HEAD/docs/OMP.md) covers where it behaves differently from the pi version.

It uses your own Google account, so read the [terms of service](#terms-of-service) note before you install.
