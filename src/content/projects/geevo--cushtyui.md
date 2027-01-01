---
repo: "Geevo/CushtyUI"
name: "CushtyUI"
description: "High performance, cross-platform UI framework for C# and .NET. Declarative, no XAML, drawn on the GPU, built for NativeAOT. Windows, Linux and macOS."
readmeQualityOk: true
url: "https://github.com/Geevo/CushtyUI"
homepage: "https://www.nuget.org/packages/CushtyUI"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["cross-platform", "csharp", "desktop", "direct3d11", "dotnet", "gpu", "gui", "linux", "macos", "metal"]
stars: 335
forks: 17
openIssues: 0
closedIssues: 15
watchers: 4
contributors: 4
recentReleases: 5
createdAt: "2026-12-25T21:44:47Z"
lastCommitAt: "2027-01-01T11:43:44Z"
lastReleaseAt: "2026-12-30T21:03:25Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 32
maintainers: ["Geevo", "fduman", "StarterX4"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1511841063/2e279109-b9e6-4d5e-a1a7-6fc457363832"
---

# CushtyUI

A cross-platform UI framework for C# and .NET, for high performance desktop apps. Everything is drawn on the GPU, and
animation stays smooth at high refresh rates, even while your page is busy.

- **Declarative, in plain C#.** No XAML, no bindings, no reflection: a page describes its window from your state.
- **Smooth at 240 Hz.** Animation, and a scroll in motion, run on a thread of their own, so a page that takes 40 ms to
  make doesn't hold them up. Measured on Windows.
- **One small executable.** Built for NativeAOT, for Windows, Linux or macOS, with little memory and frames that
  allocate nothing.
- **It moves by itself.** What changes place or size springs there, and what comes in or goes fades. You write where
  things are, not how they get there. One more call and a card grows into the page it opens.
- **Batteries included.** Buttons, fields, lists, tables, menus, dialogs, charts, rich-text and code editors, glass and
  blur, light and dark themes, and screen reader support, all in one package.
- **It runs in a browser too,** as WebAssembly, from the same C# ([how](https://github.com/Geevo/CushtyUI/blob/HEAD/docs/reference.md#in-a-browser)).
