---
repo: "tofutools/tclaude"
name: "tclaude"
description: "Coding agent orchestrator"
readmeQualityOk: true
url: "https://github.com/tofutools/tclaude"
homepage: "https://tofutools.github.io/tclaude/"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [70, 27]
stars: 12
forks: 6
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-03-07T11:04:30Z"
lastCommitAt: "2026-12-29T09:29:22Z"
lastReleaseAt: "2026-03-07T12:35:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 68
maintainers: ["GiGurra", "Taure"]
openGraphImageUrl: "https://opengraph.githubassets.com/f99e03bfb0804ffa9919f2e9cea648693e86831103540f2a25f098baaf4dd522/tofutools/tclaude"
---

# tclaude

`tclaude` is a self-hosted agentic dev environment: a Go CLI plus daemon that
wraps vendor coding CLIs ("harnesses") in tmux and adds the operations layer
you need to run many agents seriously. Durable sessions, searchable history,
a fleet dashboard, agent-to-agent mail, teams with identity and permissions,
sandboxing, and automation, all running on your own machine.

It wraps six harnesses — [Claude Code](https://claude.ai/code),
[OpenAI Codex CLI](https://developers.openai.com/codex/cli),
[OpenCode](https://opencode.ai),
[GitHub Copilot CLI](https://github.com/features/copilot/cli),
[Google Gemini CLI](https://github.com/google-gemini/gemini-cli) (beta), and
[pi](https://github.com/earendil-works/pi) (beta) — behind one
workflow, so a team can mix vendors and switch as models improve. tclaude is
MIT-licensed; the models are the only external part.
