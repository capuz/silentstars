---
repo: "BEX-Robotics/towel"
name: "towel"
description: "Fast, lean, native git client for Linux, macOS and Windows (Qt 6 + libgit2, no Electron). Always know where your HEAD is."
readmeQualityOk: true
url: "https://github.com/BEX-Robotics/towel"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["git", "git-gui", "libgit2", "qt6", "cpp", "desktop-app", "git-client", "gui", "linux", "macos"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 8
createdAt: "2026-11-24T09:54:38Z"
lastCommitAt: "2026-12-24T12:30:58Z"
lastReleaseAt: "2026-12-17T22:10:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 54
maintainers: ["pavel-teramips", "pavel-bex", "moses-bex"]
openGraphImageUrl: "https://opengraph.githubassets.com/19c78835f8944f4e39a2331d762034a23cd9acc642b48a8309f576dfd1f9cb55/BEX-Robotics/towel"
---

# Towel

*Always know where your HEAD is.*

A fast, native git client for Linux, macOS and Windows. Qt 6 Widgets with everything
custom-painted, libgit2 for reading, your own `git` for every write. No Electron, no web
engine: under 100 MB resident with a 12,700-commit repository open, and history costs
~48 bytes per commit. Free and open source (GPL-3.0).

## What it does

- **Commit graph**: colored lanes, avatars (GitHub / Gravatar), branch and tag pills,
  and a size icon per commit, from a pencil for a one-liner to the big bang for a sweeping change
- **Diffs**: unified or split, hunks or full file, word-level marks, syntax highlighting,
  image diffs; select commits (Ctrl+click, Shift+click) and right-click to see **their changes
  together** or to **compare** two
- **Blame and file history**: right-click a file; click a blamed line to jump to its commit
- **Search** by message, author, SHA or branch, or `code:text` and `file:path` across history
- **Commit**: stage files or hunks, amend, stash, edit messages; **undo** for anything that
  moved a branch
- **Undo any part of a change**: right-click a file, a block or one change inside a line in
  a diff.
