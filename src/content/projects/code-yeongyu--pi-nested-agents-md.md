---
repo: "code-yeongyu/pi-nested-agents-md"
name: "pi-nested-agents-md"
description: "Nested AGENTS.md context injection for pi-mono coding-agent — ported from omo (oh-my-openagent). Walks up from any read file, injects nearby AGENTS.md into the tool result, with TUI status line, optional widget, /nested-agents toggle, --no-nested-agents flag, realpath-based root containment, code-point-safe truncation."
readmeQualityOk: true
url: "https://github.com/code-yeongyu/pi-nested-agents-md"
homepage: "https://github.com/code-yeongyu/pi-nested-agents-md"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["agents-md", "claude-md", "coding-agent", "extension", "omo", "pi", "pi-mono", "typescript", "pi-coding-agent", "pi-extension"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-04-29T05:46:37Z"
lastCommitAt: "2026-12-19T09:27:54Z"
lastReleaseAt: "2026-09-24T06:35:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 73
undervaluedScore: 33
maintainers: ["doribot-ai", "code-yeongyu"]
openGraphImageUrl: "https://opengraph.githubassets.com/69ad38fefa20f7810a6aca171ef9592ea49c13e3bb7e4b65d8affa198c1907fb/code-yeongyu/pi-nested-agents-md"
---

# pi-nested-agents-md

> **From [omo (oh-my-openagent)](https://github.com/code-yeongyu/oh-my-openagent)** — ported to [pi-mono](https://github.com/earendil-works/pi-mono)'s coding-agent extension API.

A pi-mono coding-agent extension that automatically injects nearby `AGENTS.md` files into the agent's context whenever it reads a file in a nested directory. When the agent reads `src/components/Button.tsx`, this extension finds `src/AGENTS.md` and `src/components/AGENTS.md`, attaches their contents to the read tool result, and the agent gets the surrounding directory's rules without you having to paste them yourself.

The pi coding-agent already loads the project root's `AGENTS.md` (and the chain of ancestor `AGENTS.md` files above the project root) at session start. **This extension fills the missing piece**: nested `AGENTS.md` files inside subdirectories of your project. That mirrors how [omo's `directory-agents-injector`](https://github.com/code-yeongyu/oh-my-openagent/tree/main/src/hooks/directory-agents-injector) injects nested context into opencode.
