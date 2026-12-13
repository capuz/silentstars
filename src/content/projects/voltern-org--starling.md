---
repo: "voltern-org/starling"
name: "starling"
description: "Managed-first .NET web browser engine, built from primitives"
readmeQualityOk: true
url: "https://github.com/voltern-org/starling"
homepage: "https://starlingbrowser.com"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["browser-engine", "csharp", "css", "dotnet", "html", "rendering", "web", "web-browser"]
stars: 97
forks: 8
openIssues: 2
closedIssues: 67
watchers: 0
contributors: 7
recentReleases: 5
createdAt: "2026-05-18T12:35:21Z"
lastCommitAt: "2026-12-13T18:18:54Z"
lastReleaseAt: "2026-12-12T05:56:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["codymullins", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b19a912009fb4329067c4b24e22dcb1029168cabe60f91a92baac09cf331e0e/voltern-org/starling"
discussionCount: 0
---

# Starling

Starling is a web browser engine written in .NET. It has its own HTML parser, DOM, CSS, layout, paint, and JavaScript engine. There is no Chromium, Gecko, or WebKit inside. It is experimental.

Use it from a .NET app or the command line:

- **Embed it** with [page sessions](https://github.com/voltern-org/starling/blob/HEAD/docs/page-session.md) for navigation, input, queries, and CPU frames. Install the `Starling.Engine` NuGet package.
- **Browse pages in the terminal**, or render them to PNG, with the `starling` command-line tool. Install the `Starling` .NET tool.

Both packages are previews. The engine package needs .NET 11. Installing the tool needs the .NET SDK, version 10 or later. Each [GitHub release](https://github.com/voltern-org/starling/releases) also has a [standalone `starling` build](https://github.com/voltern-org/starling/blob/HEAD/docs/packages/Starling.md#install-without-net) that needs no .NET.

```bash
dotnet add package Starling.Engine
dotnet tool install --global Starling
starling browse https://example.com
```
