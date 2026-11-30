---
repo: "yunsii/wezdeck"
name: "wezdeck"
description: "A local-first web console for AI coding sessions, with tmux-backed execution and on-demand terminal access. / 本地优先的 AI 编程会话 Web 控制台，tmux 承载执行，终端按需接管。"
readmeQualityOk: true
url: "https://github.com/yunsii/wezdeck"
homepage: "https://wezdeck.yuns.love/"
language: "TypeScript"
languages: ["TypeScript", "Shell"]
languagePcts: [35, 33]
topics: ["agent-orchestration", "ai-agents", "claude-code", "codex", "developer-tools", "git-worktree", "lua", "terminal", "terminal-multiplexer", "tmux"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-03-28T02:06:37Z"
lastCommitAt: "2026-11-30T12:40:09Z"
lastReleaseAt: "2026-11-21T08:44:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 90
undervaluedScore: 68
maintainers: ["yunsii"]
openGraphImageUrl: "https://opengraph.githubassets.com/840ed12fd15ce2162a459f470f53049ad0f36e4d2fc8f8c981d5d07105a93900/yunsii/wezdeck"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/yuns", "CUSTOM:https://afdian.com/a/yunslove"]
---

> See every agent session in the web console. tmux keeps the work running; open a terminal when you need the real TUI.

This repository is the source of truth for the WezDeck runtime. The GitHub repo is [`yunsii/wezdeck`](https://github.com/yunsii/wezdeck).

WEZ now reads **Web Exchange Zone**: the web is where people and agents continue their conversations. Deck is the workspace for those conversations and their attention states. WezDeck began as a WezTerm configuration; this is its current product meaning, not a claim about the original name.

## Design stance

WezDeck is a **web-first workspace** for conversations with local AI coding agents. Read, send, answer prompts, and return to ongoing sessions from a desktop or phone. tmux hosts the agents, and the selected terminal opens when the full TUI is needed. Three constraints shape every new interaction. They are also **binding agent guidance** in [`AGENTS.md` · Design stance](https://github.com/yunsii/wezdeck/blob/HEAD/AGENTS.md#design-stance) / Hard Rules.
