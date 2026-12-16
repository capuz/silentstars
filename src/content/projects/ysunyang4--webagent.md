---
repo: "ysunyang4/webagent"
name: "webagent"
description: "Browser extension that connects web AI assistants (ChatGPT, Google AI Studio, Gemini, DeepSeek, Kimi, Qwen) to the local Nexus execution layer for workspace, file, and script workflows."
readmeQualityOk: true
url: "https://github.com/ysunyang4/webagent"
homepage: "https://blog.ycu.de5.net"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [70, 28]
topics: ["ai-agent", "browser-extension", "chrome-extension", "llm", "local-ai", "mcp", "webagent"]
stars: 212
forks: 54
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-11T01:32:04Z"
lastCommitAt: "2026-12-16T09:10:30Z"
lastReleaseAt: "2026-12-16T07:37:00Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 36
maintainers: ["ysunyang4", "wynx1123"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce7d0cf0b26346967223d8589294c290f4db22161c3da2bc7819780090d41588/ysunyang4/webagent"
fundingLinks: ["KO_FI:https://ko-fi.com/ryansun", "CUSTOM:https://github.com/ysunyang4/webagent#7--support--sponsorship"]
---

# Nexbr

[简体中文](https://github.com/ysunyang4/webagent/blob/HEAD/README.zh-CN.md)

Nexbr is the desktop successor to the WebAgent browser extension: a multi-account web-AI desktop app with the full WebAgent capability set built in. Every window/slot is isolated (its own login state), so you can run many platforms and many accounts side by side.

- **GPT / Gemini**: connect to local tools via MCP
- **DeepSeek, Google AI Studio, Kimi, Qwen, Doubao, Z.ai, Duck.ai, Claude** and other web AIs: connect via the WebAgent injection protocol — the AI outputs a `nexus` code block to call local tools (run commands, read/write files, …) and results are refilled into the chat automatically
- Right-side WebAgent panel: prompt injection, auto-execute, silent memory, data masking, safety polish, rate-limit cooldown, refill buffer, consecutive-call limit (up to 100 rounds), per-message protocol reminder, execution log panel
- Custom sites auto-resolve their favicon; shortcuts work at any focus; minimalist black/white/gray UI
- **Interface language**: follows your system locale by default (Chinese on zh locales, English everywhere else); switchable in Settings (System / 简体中文 / English).
