---
repo: "EvotecIT/ConsoleMonster"
name: "ConsoleMonster"
description: "Console rendering for .NET and PowerShell: tables, trees, panels, charts and live dashboards, with no package dependencies. Runs on Windows PowerShell 5.1 and PowerShell 7."
readmeQualityOk: true
url: "https://github.com/EvotecIT/ConsoleMonster"
homepage: "https://consolemonster.dev"
language: "C#"
languages: ["C#"]
languagePcts: [78]
topics: ["powershell", "charts", "console", "csharp", "dashboard", "dotnet", "native-aot", "netstandard", "powershell-module", "tables"]
stars: 100
forks: 9
openIssues: 0
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 7
createdAt: "2021-06-13T07:19:56Z"
lastCommitAt: "2026-12-06T11:25:02Z"
lastReleaseAt: "2026-11-06T09:59:03Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 54
maintainers: ["PrzemyslawKlys"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd651b239955bb9c5c76d1ad8bffa0824b03d78f603331d026187728f27092c1/EvotecIT/ConsoleMonster"
fundingLinks: ["GITHUB:https://github.com/PrzemyslawKlys", "CUSTOM:https://paypal.me/PrzemyslawKlys"]
---

# ConsoleMonster

**Everyday output in one line. The monster when you need it.**

ConsoleMonster makes the output of the commands you already run readable, and draws tables, trees, charts, live
runs, dashboards, menus and forms when you need more. It is one engine for Windows PowerShell 5.1, PowerShell 7 and
.NET, with no package dependencies. A setting has one name everywhere (`-Title` in PowerShell, `Title =` and
`.Title()` in C#), and when the output goes to a file, a log or CI, it writes plain lines instead of escape codes.

[Website](https://consolemonster.dev/) · [Documentation](https://consolemonster.dev/docs/) ·
[Demos](https://consolemonster.dev/demos/) · [Widgets](https://consolemonster.dev/widgets/) ·
[.NET API](https://consolemonster.dev/api/) · [PowerShell commands](https://consolemonster.dev/powershell/commands/)

## Start in PowerShell

```powershell
Install-Module ConsoleMonster -Scope CurrentUser
Import-Module ConsoleMonster
Get-Process | Sort-Object CPU -Descending | Select-Object -First 8 | Show-ConsoleTable
```
