---
repo: "demosthenesk/LinBASIC-Studio"
name: "LinBASIC-Studio"
description: "A Visual Basic 6 compatible development environment for Linux and Windows"
readmeQualityOk: true
url: "https://github.com/demosthenesk/LinBASIC-Studio"
homepage: "https://discord.gg/sRHCxRzHAZ"
language: "C"
languages: ["C", "C++"]
languagePcts: [37, 29]
stars: 9
forks: 2
openIssues: 1
closedIssues: 13
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T14:57:13Z"
lastCommitAt: "2026-12-26T23:42:58Z"
lastReleaseAt: "2026-12-05T20:44:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 63
maintainers: ["demosthenesk", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4be32e1811ae1ba1709e6d5a55b98c04cd602bd541a2d74e5cc15349cc1e5777/demosthenesk/LinBASIC-Studio"
---

# LinBASIC Studio

**A Visual Basic 6 compatible development environment for Linux and Windows.**

> **Since 2.1.12: Remote Server Files and Remote Automation** (Phase 65, VB6 Enterprise on Windows 7 the oracle).
> Project → Properties → Component → **Remote Server Files** now works: File → Make of an ActiveX EXE, DLL or control
> writes the `.VBR` and the `.TLB` next to the component, byte for byte as VB6 writes them (the same GUIDs given -
> Binary Compatibility against VB6's file - on Linux and Windows, 32 and 64-bit). The type libraries of all COM servers
> are now VB6's byte for byte too: the order of VB6's names, GUIDs and strings, VB6's custom data, `VB_HelpID`, the help
> file and context, the Enums and Types class by class (and no Enums of standard modules, which VB6 keeps private).
> New tools in the Tools menu (and on their own): **Client Registration** (`python3 -m lbstudio.clireg`, as VB6's
> CLIREG32, the same switches and the same registry) and the **Remote Automation Connection Manager**
> (`python3 -m lbstudio.racmgr`, as RACMGR32).
