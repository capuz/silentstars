---
repo: "WenyuChiou/agent-board"
name: "agent-board"
description: "A local dashboard for AI agents that shows what each one is doing and which one is waiting on you. Works with Claude Code, Codex, Antigravity, Cursor, OpenCode, Grok Build and Hermes Agent. Runs on your computer, keeps everything in one Markdown file, no account."
readmeQualityOk: true
url: "https://github.com/WenyuChiou/agent-board"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [54, 45]
topics: ["ai-agents", "antigravity", "claude-code", "cli", "codex", "coding-agents", "cursor", "developer-tools", "local-first", "opencode"]
stars: 67
forks: 10
openIssues: 302
closedIssues: 1176
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-16T19:59:16Z"
lastCommitAt: "2026-12-26T19:40:04Z"
lastReleaseAt: "2026-11-24T15:18:10Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 39
maintainers: ["WenyuChiou", "SUPERD6"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1422618347/2b859fe9-3c61-4f95-b7bb-4c0668801ac3"
---

Claude Code, Codex, Antigravity and other AI agents report to one board on your computer. When one stops to ask you something, its question goes to the top within seconds, so you stop hunting through windows. One Markdown file, no account.

## Quick start

With Node.js 22+, in any terminal:

```sh
npx @wenyuchiou/agent-board@next setup
```

Then open a new session of your agent and run:

```sh
npx @wenyuchiou/agent-board@next
```

- `setup` shows what it will change and asks once before it writes.
- In that new session, type `/agent-board` (`$agent-board` in Codex; in Hermes, ask it for the Agent Board skill), or run the second command (Cursor has no such command).
- Per-agent steps, language, options and other ways to install: [setup guide](https://github.com/WenyuChiou/agent-board/blob/HEAD/docs/SETUP.md#after-setup-per-agent).

Answer `Set these up? [Y/n]` to install. To update a setup install, run the second command again; it asks only when it needs a choice.

If you installed the Claude Code plugin, update the plugin in Claude Code and reload it, then run `/progress connect`.
