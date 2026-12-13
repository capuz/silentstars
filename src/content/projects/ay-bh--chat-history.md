---
repo: "ay-bh/chat-history"
name: "chat-history"
description: "Search, inspect, and export Claude Code, Cursor & Codex history"
readmeQualityOk: true
url: "https://github.com/ay-bh/chat-history"
homepage: "https://crates.io/crates/chat-history"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-skill", "ai-tools", "chat-history", "claude-code", "cli", "conversation-history", "cursor-ide", "developer-tools", "rust", "ai-agent"]
stars: 17
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-03-19T20:57:38Z"
lastCommitAt: "2026-12-13T18:13:55Z"
lastReleaseAt: "2026-09-18T14:07:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 62
maintainers: ["ay-bh"]
openGraphImageUrl: "https://opengraph.githubassets.com/23fcc11266f67677c2afa219fb5a140048e403ffd2288048c89517a418c30eaa/ay-bh/chat-history"
---

# chat-history

Search local conversations from Claude Code, OpenAI Codex, Cursor and Grok Build desktop. Run `ch` in your terminal or ask your coding agent to look up earlier work with the [history skill](https://github.com/ay-bh/chat-history/blob/HEAD/SKILL.md).

## Install

Install the CLI and the bundled `history` skill. If you already have `ch`, run only `ch install-skill`.

```bash
cargo install chat-history --locked  # Requires Rust 1.91 or later
ch install-skill
```

Cargo installs `ch` and `chat-history` in `~/.cargo/bin` by default. Both accept the same commands. On Windows, `~` refers to `%USERPROFILE%`.

| Agent | Invoke the skill | Installed file |
|---|---|---|
| Claude Code | `/history` | `~/.claude/skills/history/SKILL.md` |
| Codex | `$history` | `~/.agents/skills/history/SKILL.md` |
| Cursor | `/history` | `~/.agents/skills/history/SKILL.md` |

The CLI also installs the skill on first use and refreshes managed copies on upgrades. It leaves local edits alone. Set `CHAT_HISTORY_NO_AUTO_INSTALL=1` to skip automatic installation and updates.
