---
repo: "nikshepsvn/tako"
name: "tako"
description: "Tako: a native macOS terminal for running many Claude Code and Codex agents at once. Open source, MIT."
readmeQualityOk: true
url: "https://github.com/nikshepsvn/tako"
homepage: "https://nikshepsvn.com/tako/"
language: "Swift"
languages: ["Swift", "C"]
languagePcts: [46, 34]
topics: ["ai-agents", "chromium", "claude-code", "codex", "libghostty", "macos", "swift", "terminal", "coding-agents", "developer-tools"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-10-02T19:48:09Z"
lastCommitAt: "2026-12-22T12:55:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 58
maintainers: ["nikshepsvn"]
openGraphImageUrl: "https://opengraph.githubassets.com/be0b6410a781ca7f1e2b92d6302c02cfde956ce035cc0d66737c707091f8f85a/nikshepsvn/tako"
---

Tako runs Claude Code and Codex side by side in real terminals, and keeps track of them for you:<br>
  which one needs an answer, which one is done, and what each one changed.<br>

> **蛸 (tako)**: *octopus*. Eight arms, many agents, one calm head. (Formerly Kuronami, then Hyperterm.)

---

## Why Tako

Running five agents in parallel isn't hard. **Keeping track of them is.** The bottleneck moves from typing to *attention*: which agent is stuck on an approval, which one finished with a diff to read, which one is quietly burning your rate limit, and which two are about to edit the same file.

Tabs and tmux panes can't answer those questions. Chat-style agent apps answer some of them by swapping the real CLI for their own UI. Tako keeps **the real `claude` and `codex` running in real terminals**, the exact tools you already use with your config, skills and MCP servers, and builds the control room around them.

## Sumi and the steward

Past three or four agents, two jobs eat your day: telling agents what to do next, and keeping the Mac from grinding to a halt. Tako hands each one to a helper.
