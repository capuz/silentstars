---
repo: "demosthenesk/LinBASIC-Studio"
name: "LinBASIC-Studio"
description: "A Visual Basic 6 compatible development environment for Linux and Windows"
readmeQualityOk: true
url: "https://github.com/demosthenesk/LinBASIC-Studio"
homepage: "https://discord.gg/sRHCxRzHAZ"
language: "C"
languages: ["C", "C++"]
languagePcts: [41, 31]
stars: 8
forks: 2
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T14:57:13Z"
lastCommitAt: "2026-12-17T10:25:27Z"
lastReleaseAt: "2026-12-05T20:44:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 64
maintainers: ["demosthenesk", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/881f5484b3711ba36344ebad9c94a8774e229a2809b63695242ac9c39f55f37e/demosthenesk/LinBASIC-Studio"
---

# LinBASIC Studio

**A Visual Basic 6 compatible development environment for Linux and Windows.**

> **Since 2.1.2**: **ActiveX controls on Windows get the ambient properties of their form**, as VB6 gives them:
> `Ambient.BackColor`, `ForeColor` and `Font` are the form's while the control reads its properties and after it is put
> in its window (they were 0 and the font of the dialogs), with no `AmbientChanged` at load. Around a VB6 user control
> whose `BackStyle` is 0 (transparent) the control's container is seen, not whatever was behind the window. The IDE
> designer draws the buttons inside VB6 user controls (they were black boxes) and gives them `Ambient.UserMode = False`
> and the control's name. **MSHFlexGrid / MSFlexGrid** have VB6's own defaults (`BackColorBkg`, `GridColor`,
> `GridColorFixed`, `BorderStyle`, `FocusRect`, `GridLinesFixed`), and the grid properties that were missing. A
> ButtonPlus without a `Caption` in the .frm shows its name, as the control does. New test `tests/com/f_ocxamb`
> (VB6 oracle, a VB6-made OCX of its own, `LbAmbTest`).
