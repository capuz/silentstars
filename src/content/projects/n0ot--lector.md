---
repo: "n0ot/lector"
name: "lector"
description: "Lector is a screen reader for Unix-like terminals"
readmeQualityOk: true
url: "https://github.com/n0ot/lector"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 13
closedIssues: 69
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2023-08-02T00:57:14Z"
lastCommitAt: "2026-12-04T19:50:39Z"
lastReleaseAt: "2026-11-26T05:40:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 83
maintainers: ["n0ot"]
openGraphImageUrl: "https://opengraph.githubassets.com/50fed31fc66b9ee1d82a60066cf914281b89183c77255bed00c520349f650d22/n0ot/lector"
---

# Lector

Lector is a screen reader for the terminal. It speaks new output as it
appears, and lets you go back and read anything on screen without disturbing
the program you are running.

## What you get

- **Live reading.** New terminal output is spoken as it arrives.
- **Review.** Read by line, word, or character, search, and copy text, all
  without moving the application's cursor.
- **Table navigation.** Move through terminal tables cell by cell, with row and
  column headers.
- **Clipboard history.** Keep the last ten things you copied and paste any of
  them.
- **tmux support.** Each pane of a `tmux -CC` session gets its own reading and
  review state.
- **Lua configuration.** Change options, rebind keys, and script your own
  commands.

## Install

Homebrew installs the latest stable Lector binary. To build the current
development version from source, install with `--HEAD`.

```sh
brew install n0ot/tap/lector
brew install --HEAD n0ot/tap/lector
```
