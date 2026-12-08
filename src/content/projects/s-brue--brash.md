---
repo: "s-brue/brash"
name: "brash"
description: "A shell wrapper with an inline command bar"
readmeQualityOk: true
url: "https://github.com/s-brue/brash"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-04T13:02:46Z"
lastCommitAt: "2026-12-08T17:58:02Z"
lastReleaseAt: "2026-12-07T16:12:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["s-brue"]
openGraphImageUrl: "https://opengraph.githubassets.com/b1a8262c6eba59f145a8eaf891a4586267bbd265eb45526511dbf99b2ccffb37/s-brue/brash"
---

# brash

> **Note:** brash has been developed with the help of AI.

**A shell wrapper with an inline command bar**, in the style of the Claude Code CLI.
Type in a bar anchored to the bottom of the terminal; command output flows from the top of
the screen downwards and then into the real scrollback. It wraps the shell you already use,
so your aliases and tools keep working.

* **A bar you can shape**: a line above and below the place you type, plus optional rows
  above and under it, showing the user, host, directory, git state, CPU and memory, the time,
  or the output of your own commands.
* **Four modes**: `full`, `simple`, `minimal` and `empty`, from everything to just the line
  you type on.
* **Several bars, one key**: `Shift+Tab` changes the bar while you work, through the modes or
  [bars of your own](#several-bars-one-key).
* **Themes**: 34 built in (Dracula, Nord, Solarized, Gruvbox, Tokyo Night, Catppuccin...) and
  your own `.theme` files. Prompts carry no color codes; every token has its color in the theme.
