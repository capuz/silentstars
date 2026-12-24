---
repo: "hexide-io/HexIDE"
name: "HexIDE"
description: "An open, cross-platform IDE for Visual Basic 6. Forms, toolbox, properties and project explorer, running natively on Windows, macOS and Linux."
readmeQualityOk: true
url: "https://github.com/hexide-io/HexIDE"
homepage: "https://hexide.io"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["avalonia", "cross-platform", "csharp", "dotnet", "ide", "language-server", "retrocomputing", "vb6", "vba", "visual-basic"]
stars: 22
forks: 7
openIssues: 587
closedIssues: 2869
watchers: 3
contributors: 4
recentReleases: 8
createdAt: "2026-07-06T23:13:34Z"
lastCommitAt: "2026-12-24T10:48:49Z"
lastReleaseAt: "2026-11-30T05:44:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 54
maintainers: ["imojenisys"]
openGraphImageUrl: "https://opengraph.githubassets.com/b28b0ade41705fad924c4fab2ea452fde8158adde34fedbf32552865ac76ecd6/hexide-io/HexIDE"
discussionCount: 0
---

# HexIDE

**An open, cross-platform IDE for Visual Basic 6 & VBA.**

HexIDE reads and writes native `.vbp`/`.frm`/`.bas`/`.cls` files and layers on a modern,
LSP-backed editor — IntelliSense, diagnostics, code folding, rename, and formatting — over a
form designer and project manager. It runs on Windows, macOS, and Linux. No COM, no registry,
no Visual Studio required.

> **Status: Alpha — early developer preview.** HexIDE is a working cross-platform VB6
> *editor and form designer*. It is **not a compiler** — the built-in interpreter runs only a
> subset of VB6. **File → Make** packages a project with that interpreter as a standalone program;
> a native `.exe` still needs an installed copy of the original VB6 (Windows only). Treat it as an
> early preview, not a finished product.
> Contributions and feedback are very welcome.
>
> **Work on a copy.** The file-format work has come a long way — all 22 of VB6's own template forms now
> survive a save byte-for-byte — but that corpus is Microsoft's templates, not your project. Anything hosting a third-party OCX is the known
> weak edge. See [Opening real VB6 projects](#real-projects) for exactly what it does and does not
> preserve.
