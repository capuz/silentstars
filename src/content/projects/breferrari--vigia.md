---
repo: "breferrari/vigia"
name: "vigia"
description: "A live diff monitor for the terminal pane beside your coding agent. Built to stay open, not opened once per review."
readmeQualityOk: true
url: "https://github.com/breferrari/vigia"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["ai-agents", "developer-tools", "diff", "git", "ratatui", "rust", "terminal", "tui"]
stars: 21
forks: 1
openIssues: 81
closedIssues: 365
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-29T22:43:33Z"
lastCommitAt: "2026-12-15T09:56:49Z"
lastReleaseAt: "2026-08-16T17:12:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 42
maintainers: ["breferrari", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1316622249/4b3c503a-5401-44ed-8d83-1c96f10cf3ac"
fundingLinks: ["GITHUB:https://github.com/breferrari", "KO_FI:https://ko-fi.com/brennoferrari"]
discussionCount: 0
---

***vigia*** *(Portuguese): a watchman, the one who keeps watch. At sea, also a porthole.*

**Your agent writes in one pane. `vigia` watches in the terminal pane beside it, and carries your words back.**

It shows the working-tree diff live, as the agent writes it. Click a line, type one sentence, and it goes to the agent that wrote that line.

`< 50 ms` to first paint · `60 fps` while files are being written · `0` wakeups while idle · legible at `40` columns · pure Rust, on macOS · Linux · Windows

---

## 🔭 Why

**This is not a diff viewer you open.** A diff viewer shows *what changed* once, when you ask. A coding agent edits **fast**, across **many files**, often while you are reading something else. Its scrollback tells you what it *said* it did, not what actually changed on disk.

`vigia` shows what actually changed, continuously, without you touching it. It also sends a sentence from you back to the agent, tied to the line you were looking at. One pane writes. One pane watches, and answers.
