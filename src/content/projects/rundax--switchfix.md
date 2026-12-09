---
repo: "rundax/SwitchFix"
name: "SwitchFix"
description: "macOS menu bar utility that auto-corrects keyboard layout mistakes. Type in the wrong layout (English instead of Ukrainian/Russian) and SwitchFix detects it, deletes the mistyped word, switches the layout, and retypes the correct text — like PuntoSwitcher, but native and lightweight."
readmeQualityOk: true
url: "https://github.com/rundax/SwitchFix"
language: "Swift"
languages: ["Swift"]
languagePcts: [89]
stars: 31
forks: 7
openIssues: 0
closedIssues: 9
watchers: 2
contributors: 5
recentReleases: 2
createdAt: "2026-02-18T16:01:23Z"
lastCommitAt: "2026-12-09T17:11:26Z"
lastReleaseAt: "2026-10-07T08:49:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 56
maintainers: ["Hantok", "OleksandrK-Automat-IT"]
openGraphImageUrl: "https://opengraph.githubassets.com/db6b53e50c70e288dce216981e492a49f1382e58666702c208c2213e17ae5d83/rundax/SwitchFix"
---

# SwitchFix

A macOS menu bar utility that automatically corrects keyboard layout mistakes. Type in the wrong layout (e.g., English instead of Ukrainian/Russian) and SwitchFix detects it, deletes the mistyped word, switches the layout, and retypes the correct text — like PuntoSwitcher, but native, lightweight, and modern.

## Features

- **Automatic correction** — detects wrong-layout words on space/enter; when a later word confirms the mistake, it can also correct preceding words in the same typing run.
- **Personal exceptions** — protect names, abbreviations, and other words from automatic correction in Settings. Explicit hotkey and layout-switch corrections still work.
- **Hotkey mode** — correct only when you press Ctrl+Shift+Space (configurable), or a single modifier tap such as Control.
- **Selection correction** — select text and press the hotkey to convert it.
- **Permissions indicator** — shows the status of required macOS permissions in the app menu.
- **Revert hotkey** — press `CapsLock` (configurable) right after a correction to restore exactly what you typed. `Cmd+Z` is left to the app you are typing in and uses its own undo.
