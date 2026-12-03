---
repo: "im-ian/crew"
name: "crew"
description: "Local model multi-agent desktop"
originalDescription: "로컬 모델 멀티 에이전트 데스크톱"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/im-ian/crew"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [52, 40]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-31T00:20:14Z"
lastCommitAt: "2026-12-03T02:56:59Z"
lastReleaseAt: "2026-11-05T03:01:37Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["im-ian"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1351838710/161ef4de-e1a7-4be4-aa60-22a27e06bcd8"
---

# Crew

A Mac app that gathers the [Grok](https://grok.com) / [Claude Code](https://docs.anthropic.com/en/docs/claude-code) / [Codex](https://github.com/openai/codex) / Antigravity / Gemini / Copilot / OpenCode CLIs you already use into bots within a single window. You can create bots with divided roles, such as Claude for review and Grok for implementation, and have them hand work off to each other in one window.

- Chat 1:1 with a single bot
- Call another bot with `@name` during a conversation
- Have bots hand off work directly to each other
- Assign work to bots via routines at scheduled times
- Open the same screen from outside in a phone browser

Crew does not include any models. It runs the CLI you have installed and only shows that CLI's answer in a speech bubble.

---

## Installation

macOS only. The line below installs the latest release to `/Applications/Crew.app` and creates the `~/.local/bin/crew` CLI link.

```bash
curl -fsSL https://raw.githubusercontent.com/im-ian/crew/main/scripts/install-macos.sh | bash
```
