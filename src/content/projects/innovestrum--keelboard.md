---
repo: "innovestrum/keelboard"
name: "keelboard"
description: "A small board on your own computer where your AI agents ask and you decide."
readmeQualityOk: true
url: "https://github.com/innovestrum/keelboard"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [63, 32]
topics: ["ai-agents", "claude-code", "decision-making", "developer-tools", "human-in-the-loop", "mcp", "mcp-server", "rust", "self-hosted", "claude-code-plugin"]
stars: 6
forks: 0
openIssues: 38
closedIssues: 118
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-08T19:26:24Z"
lastCommitAt: "2026-12-28T13:26:57Z"
lastReleaseAt: "2026-12-28T12:23:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 53
maintainers: ["dhopkalo"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3fb0530b75962ea580a3a5e9ca052982d987d7e14699d02415f670faa1cff63/innovestrum/keelboard"
---

AI agents work fast, and often several of them at the same time. When they need a decision from
you, the question gets lost in a long chat. Or the agent doesn't wait, and decides without you.

keelboard is a small board on your own computer. All the questions of your agents wait there, in
one place. You choose an answer, and the agent goes on.

## How it works

1. **The agent asks.** It puts a short question on the board, with options and the one it
   recommends.
2. **You choose.** You see what the question is about, pick an option or write your own answer, and
   send it, or several at once.
3. **The agent goes on.** It gets your answer, writes it down in your project and does the work.

In Claude Code, what the agent asks in the chat is on the board too. Answer where you like, once is
enough: from the board your answer goes to the chat, and what you write in the chat takes the question
off the board. [A list beside the chat](https://github.com/innovestrum/keelboard/blob/HEAD/docs/agents.md#what-waits-beside-the-chat) shows what waits in all
your projects (in a narrow terminal, after `/board`):
