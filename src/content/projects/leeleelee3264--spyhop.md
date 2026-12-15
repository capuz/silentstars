---
repo: "leeleelee3264/spyhop"
name: "spyhop"
description: "Every AI coding session on one board, each with its own progress. Claude Code, Codex and OMP in Orca, Terminal, iTerm2, Ghostty or WezTerm (macOS)."
readmeQualityOk: true
url: "https://github.com/leeleelee3264/spyhop"
homepage: "https://leeleelee3264.github.io/spyhop/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai-agents", "claude-code", "codex", "macos", "orca", "dashboard", "developer-tools", "ghostty", "homebrew", "iterm2"]
stars: 14
forks: 7
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-10-07T01:48:32Z"
lastCommitAt: "2026-12-15T10:07:01Z"
lastReleaseAt: "2026-10-08T13:20:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 57
maintainers: ["leeleelee3264", "woonrin-lee-imweb-me", "yonghyun-kim-imweb-me"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1408112954/06aab930-96a1-4255-9dbd-c76ec2b27dfa"
---

```bash
brew install leeleelee3264/tap/spyhop && open -a Spyhop
```

- **Know whose turn it is:** sessions waiting for you rise to the top of the board, and the orca in the menu bar shows how many there are.
- **Progress for each session:** Spyhop reads the transcript and lays the work out as steps: what's done, what it's on now, what's next.
- **Jump to the session:** click a card to go to that exact Orca pane or terminal tab.
- **Grouped by topic:** switch to AI topics and the AI puts sessions doing related work in one column, by what the work is about rather than which folder it runs in.

## What works where

| | Orca | Terminal, iTerm2, Ghostty, WezTerm, cmux | Claude desktop app | Other terminals |
|---|---|---|---|---|
| Go to session | the exact pane | the exact tab | that session | brings the app forward |
| Drag a card to another workspace | ✅ | ❌ | ❌ | ❌ |
| Cross-check line under a card | ✅ | ❌ | ❌ | ❌ |

Cards, steps, summaries, the detail view, AI topics and the doctor work everywhere. tmux and SSH sessions outside Orca are not supported. Full table and cmux setup: [guide](https://github.com/leeleelee3264/spyhop/blob/HEAD/docs/guide.md#what-works-where).
