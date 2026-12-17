---
repo: "blazingjj/blazingjj"
name: "blazingjj"
description: "TUI for Jujutsu/jj"
readmeQualityOk: true
url: "https://github.com/blazingjj/blazingjj"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["jj", "jujutsu", "tui", "vcs"]
stars: 40
forks: 6
openIssues: 9
closedIssues: 31
watchers: 2
contributors: 22
recentReleases: 0
createdAt: "2025-01-28T10:36:57Z"
lastCommitAt: "2026-12-17T11:24:41Z"
lastReleaseAt: "2026-09-02T17:51:19Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 92
undervaluedScore: 48
maintainers: ["dotdash", "peso"]
openGraphImageUrl: "https://opengraph.githubassets.com/901d544348abb4ba75242980460e310b3e02d8a5bc8156fa4ac5a7f234ab470f/blazingjj/blazingjj"
discussionCount: 4
---

# blazingjj - A TUI for [Jujutsu/jj](https://github.com/jj-vcs/jj)

Built in Rust with Ratatui. Interacts with `jj` CLI.

## Features

- Log
  - Scroll through the jj log and view change details in side panel
  - Create new changes from selected change with `n`, as its child or spliced
    in before or after it
  - Mark several changes with `Space` to make them the parents of a new change
  - Go to a change's parent with `-` or its child with `+`
  - Edit changes with `e`/`E`
  - Describe changes with `d`
  - Commit the working copy with `c`
  - Abandon changes with `a`
  - Duplicate a change with `D`
  - Rebase a change with `Ctrl+r`, picking what moves and where it lands
  - Absorb a change's diff into its mutable ancestors with `A`
  - See different revset with `r`
  - Set a bookmark to selected change with `b`
  - Fetch/push with `f`/`p`
  - Squash current changes to selected change with `s`/`S`
  - Yank change ID/revision to the system clipboard with `y`/`Y`
  - See how a change evolved with `v`
- Files
  - View files in current change and diff in side panel
  - See a change's files from the log tab with `Enter`
  - View conflicts list in current change
  - Untrack a file…
