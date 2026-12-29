---
repo: "Nalu-Lab/shifu"
name: "shifu"
description: "Run a team of coding agents on your Mac. Claude Code, Codex, Kimi, Antigravity, opencode, Pi and more, each in its own real terminal in one window, with what needs you listed first."
readmeQualityOk: true
url: "https://github.com/Nalu-Lab/shifu"
homepage: "https://shifu.yutailin.com/en/"
language: "Rust"
languages: ["Rust"]
languagePcts: [49]
topics: ["ai-agents", "coding-agents", "claude-code", "codex", "developer-tools", "llm-agents", "tauri", "terminal", "tmux", "macos"]
stars: 43
forks: 1
openIssues: 19
closedIssues: 143
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-08-23T05:31:31Z"
lastCommitAt: "2026-12-29T17:36:59Z"
lastReleaseAt: "2026-11-24T03:36:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 45
maintainers: ["Longado"]
openGraphImageUrl: "https://opengraph.githubassets.com/535411b18c4dc3064e864bfa6fd2fc41c87b798c24051840e482c2b91630f299/Nalu-Lab/shifu"
---

## Why Shifu

- **What needs you comes first.** When an agent stops for an approval or a reply, it moves to “Waiting for you”: the bell at the left edge counts it, amber when an approval is among them, and a click on the bell shows the list in place of the projects. An approval stays there until you answer it. A question leaves once you have read it: as you open its conversation, or, if it came while you were there, as you go on to another one; to keep questions until you answer them, turn off “Hide conversations I've read from Waiting for you” in Appearance. ⌘J jumps to the next one after the conversation in front: first the ones you have not opened (approvals, then questions, then finished replies), then the ones you have, starting over at the end.
- **Real terminals, untouched.** Each agent runs its own CLI with its own controls. Shifu adds status hooks, not a layer on top.
- **Closing the window stops nothing.** A dedicated tmux server owns the sessions. Reopen Shifu and your tasks and split layouts come back. With 0.4.36 or earlier, [save what you typed first](https://github.com/Nalu-Lab/shifu/blob/HEAD/docs/INSTALL.md#upgrading).
