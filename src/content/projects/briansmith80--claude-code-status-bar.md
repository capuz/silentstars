---
repo: "briansmith80/claude-code-status-bar"
name: "claude-code-status-bar"
description: "Configurable status bar for Claude Code: usage limits with pacing markers, context window, git state, live activity, session cost, and 8 colour themes. Pure bash, zero dependencies."
readmeQualityOk: true
url: "https://github.com/briansmith80/claude-code-status-bar"
homepage: "https://briansmith80.github.io/claude-code-status-bar/"
language: "Shell"
languages: ["Shell"]
languagePcts: [75]
topics: ["anthropic", "bash", "claude", "claude-code", "cli", "developer-tools", "status-bar", "statusline", "terminal", "claude-code-plugin"]
stars: 23
forks: 2
openIssues: 0
closedIssues: 72
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-03-05T09:58:41Z"
lastCommitAt: "2026-12-26T20:34:29Z"
lastReleaseAt: "2026-04-30T14:51:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 58
maintainers: ["briansmith80", "ArtMin96", "m1sk9"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1173382599/44d833e2-0821-4a7e-97a7-65d8028fd26b"
---

*Your quota burn, context fill, git state, and live activity, visible under every response.*

---

Claude Code warns you about your rate limit and your full context window only once it's already too late to act gracefully. This status bar keeps those numbers, plus your git state, session cost, and what Claude is doing right now, under every response:

```
~/my-app on ↱ main  ◆ Opus 4.8 (1M)  ███████░░│ 78% of 1M  5hr (2h20m) ███░░│░░░░ 37%  wk (3d4h) ███████░│░ 72%  +42 -7  ● 3 dirty  ↓2 ↑1  12m  $0.45
→ Edit SignupForm.tsx  [Edit 5 · Read 4 · Bash 2]  │  ⚒ research 12s  │  ██░░░ 2/5 Add tests
```

- **Quota**: 5-hour and weekly usage with pacing markers showing where you *should* be for even consumption.
- **Context**: a colour-coded bar that warns *before* auto-compact, not after.
- **Live activity**: a second line of running tools, subagents, and todo progress.
- **Cost**: session cost and burn rate, colour-coded.
- **Usage promotions**: when Claude runs one, such as 2x usage, a badge shows it with the time left, then goes away by itself:
