---
repo: "demosthenesk/LinBASIC-Studio"
name: "LinBASIC-Studio"
description: "A Visual Basic 6 compatible development environment for Linux and Windows"
readmeQualityOk: true
url: "https://github.com/demosthenesk/LinBASIC-Studio"
homepage: "https://discord.gg/sRHCxRzHAZ"
language: "C"
languages: ["C", "C++"]
languagePcts: [41, 30]
stars: 7
forks: 2
openIssues: 1
closedIssues: 12
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T14:57:13Z"
lastCommitAt: "2026-12-14T19:52:14Z"
lastReleaseAt: "2026-12-05T20:44:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 66
maintainers: ["demosthenesk", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f4eb91d28e3c659c8909a3dfe8d717c65226df5b8200f0b73bc030ed4d6286de/demosthenesk/LinBASIC-Studio"
---

# LinBASIC Studio

**A Visual Basic 6 compatible development environment for Linux and Windows.**

> **Coming in 2.0.0:** **the new icon** of LinBASIC Studio, everywhere: the windows of the IDE and its About box,
> the tools that run on their own, the AppImage (in every size of the desktop's icon theme) and
> `LinBASIC Studio.exe` of the Windows editions (16 to 256 pixels). And the robot over the 7,156 projects of
> Planet Source Code with 1.10.0, every difference checked against VB6: **5,061 run without an error** (4,887 before),
> 59 fewer that do not compile; the fixes of all it found - a DIB section as a `Picture`, `SetWindowRgn` during a
> paint, an owner form unloaded unloads the forms it owns (`QueryUnload` with `vbFormOwner`), `v(i)` of a `Variant`
> holding an array passed `ByRef`, `ReDim Preserve` of such a `Variant`, `Property Get` ended by `End Sub`, ADO
> `Open` with a bare `.mdb` path, `HtmlHelp` of `hhctrl.ocx`, `FindWindowEx` over the forms, and more.
> **Bookmarks and breakpoints that stay:** the IDE keeps them in `<project>.lbw` next to the `.vbp`, and they come
> back when the project opens again (see [The IDE](#the-ide)).
