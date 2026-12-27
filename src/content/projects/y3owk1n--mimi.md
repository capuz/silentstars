---
repo: "y3owk1n/mimi"
name: "mimi"
description: "A cli for macOS windows and spaces, with a simple menubar indicator. Plus optional animated auto tilings with your own layout."
readmeQualityOk: true
url: "https://github.com/y3owk1n/mimi"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["macos", "cli", "macos-spaces", "workspace", "aerospace", "hyprland", "niri", "productivity", "tiling-window-manager", "window-management"]
stars: 65
forks: 4
openIssues: 1
closedIssues: 71
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-05-31T09:05:03Z"
lastCommitAt: "2026-12-27T15:30:10Z"
lastReleaseAt: "2026-06-15T01:38:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 37
maintainers: ["y3owk1n", "dependabot[bot]", "m0n99"]
openGraphImageUrl: "https://opengraph.githubassets.com/20e7e7cfa0ec03b75b23e248038cfc432c2479b589f56d82d4aa0173fb403273/y3owk1n/mimi"
fundingLinks: ["GITHUB:https://github.com/y3owk1n"]
discussionCount: 0
---

# mimi

A macOS command line tool that switches native Spaces and moves, resizes and focuses windows, with SIP left on.

|  macOS 14+   | SIP                | Status                    |
| :----------: | :----------------: | :-----------------------: |
| Supported    | Leave it enabled   | Beta                      |

[Install](#install) · [What mimi does](#what-mimi-does) · [Configuration](#configuration) · [Compare](#how-mimi-compares) · [Docs](#documentation)

---

https://github.com/user-attachments/assets/1b21b596-1578-4344-96d3-eaea8a5ab9c0

Every window and space move in mimi is a shell command, so you can bind it to a hotkey or call it from a script.

```bash
mimi action space 2                              # jump to space 2
mimi action move_window_to_space next --follow   # move the window and follow it
mimi action resize_window left-half --cycle      # half, two thirds, a third
mimi action focus_window left                    # focus by direction
```
