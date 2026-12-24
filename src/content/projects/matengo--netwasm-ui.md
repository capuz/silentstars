---
repo: "matengo/NetWasm.UI"
name: "NetWasm.UI"
description: "UI framework for NetWasm"
readmeQualityOk: true
url: "https://github.com/matengo/NetWasm.UI"
language: "C#"
languages: ["C#"]
languagePcts: [96]
stars: 218
forks: 6
openIssues: 10
closedIssues: 83
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-02T10:21:36Z"
lastCommitAt: "2026-12-24T10:46:08Z"
lastReleaseAt: "2026-11-15T13:40:54Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 97
undervaluedScore: 31
maintainers: ["matengo", "ahazelwood"]
openGraphImageUrl: "https://opengraph.githubassets.com/202f23486582f1e82569a87185ee457d724f7b9d3a8b2c19060f3d4404862ea1/matengo/NetWasm.UI"
---

# NetWasm.UI

A reflection-free, signal-driven C# UI framework for the browser, compiled ahead-of-time to
WebAssembly with [NetWasm](https://www.netwasm.com). Inspired by Solid and Svelte rather than
Blazor: components build their DOM once, fine-grained signals patch exactly the nodes that
changed, and every state change crosses the Wasm→JS boundary **at most once**.

**Website and live examples: [netui.dev](https://netui.dev/)**,
itself a NetWasm.UI app ([source](https://github.com/matengo/NetWasm.UI/blob/HEAD/site/)).

> **Status: 0.23, an early but usable release.** The packages are on NuGet and the framework is
> tested in Chromium, Firefox and WebKit. The public API may still change in 0.x releases; every
> change is listed in the [CHANGELOG](https://github.com/matengo/NetWasm.UI/blob/HEAD/CHANGELOG.md). See
> [Compatibility and versioning](https://github.com/matengo/NetWasm.UI/blob/HEAD/docs/compatibility.md).

## Get started in 30 seconds

You need the [.NET SDK 10.0.3xx or 11](https://dotnet.microsoft.com/download).
