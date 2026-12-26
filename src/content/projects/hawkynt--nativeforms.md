---
repo: "Hawkynt/NativeForms"
name: "NativeForms"
description: "Fast, tiny, trim/AOT-compatible cross-platform UI toolkit with a Windows Forms-shaped API rendering through native widgets (Win32/GTK/Cocoa) via P/Invoke."
readmeQualityOk: true
url: "https://github.com/Hawkynt/NativeForms"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["aot", "cross-platform", "csharp", "desktop", "desktop-app", "dotnet", "dotnet-core", "gtk", "gui", "gui-framework"]
stars: 8
forks: 1
openIssues: 111
closedIssues: 248
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-07-19T07:48:57Z"
lastCommitAt: "2026-12-26T23:34:11Z"
lastReleaseAt: "2026-12-06T20:31:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 92
undervaluedScore: 57
maintainers: ["Hawkynt", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f009d405784fabc523ba3d4f0463d0c95eb986b773fcaa45b5f0d8fa27d25783/Hawkynt/NativeForms"
fundingLinks: ["GITHUB:https://github.com/Hawkynt", "CUSTOM:https://www.paypal.me/hawkynt"]
---

# NativeForms

> A fast, tiny, trim/AOT-compatible UI toolkit with a Windows Forms-shaped API. Windows, buttons,
> labels and text boxes are real platform widgets (Win32, GTK, Cocoa) driven via P/Invoke; every other
> control is owner-drawn in the host platform's own visual style.

## 🧭 Vision

WinForms is a good API trapped on one operating system. NativeForms keeps the API — `Form`, `Button`,
a `Controls` collection, `Click` — and replaces what is underneath: real native widgets where the
platform has one worth using, owner-drawn controls in the host's own visual style where it does not.

The target is that a WinForms program should port by changing its using directives, and then look
like it belongs on whatever it is running on. `docs/PRD.md` tracks the distance still to go,
box by box, rather than leaving the gap to be discovered.
