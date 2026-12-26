---
repo: "Tuxixi-Foundation/TUXIXI-Terminal"
name: "TUXIXI-Terminal"
description: "A GTK4 terminal emulator for Linux."
readmeQualityOk: true
url: "https://github.com/Tuxixi-Foundation/TUXIXI-Terminal"
homepage: "https://tuxixi.com.tr/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-10T05:46:20Z"
lastCommitAt: "2026-12-26T12:01:59Z"
lastReleaseAt: "2026-12-19T06:39:23Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 56
maintainers: ["Tuxixi-project", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f2d7d0c4f30832201d8dbd70f4d0b252cee7df6541967b5fbe88fb33cbd770b/Tuxixi-Foundation/TUXIXI-Terminal"
---

# TUXIXI Terminal

A customizable Linux terminal emulator built with Python 3, GTK4, and VTE.

## Features

- Works with your real system shell (Bash, Zsh, Fish) with proper terminal identity (`TERM_PROGRAM=tuxixi`, `COLORTERM=truecolor`, native `tuxixi` process name for `fastfetch`)
- Ghostty-style `Minimal` tab bar (hides tabs when only one is open, divides width equally on 2+ tabs) with a live `Minimal` / `Classic` switch in `Appearance → Terminal`
- Recursive split panes (side-by-side and top/bottom) with keyboard navigation (`Ctrl + Shift + Arrows`), keyboard resizing (`Ctrl + Alt + Arrows`), and clean shell termination (`SIGHUP`)
- Active process close protection — prompts before closing a pane, tab, or window while a foreground command is still running (closes immediately when the shell is idle)
- `Ctrl + Click` and right-click (`Open Link` / `Copy Link`) for URLs and OSC 8 hyperlinks
- Drag & Drop file/folder paths from any Linux file manager (Dolphin, Nautilus, Thunar, etc.) into the terminal
- `Ctrl + Mouse Scroll` font zoom, `10,000`-line scrollback history, and automatic window size memory across sessions
- Minimalist right-click context menu (`Open Link`, `Copy Link`,…
