---
repo: "mikeoliphant/UILayout"
name: "UILayout"
description: "Cross platform user interface library for C# .NET"
readmeQualityOk: true
url: "https://github.com/mikeoliphant/UILayout"
language: "C#"
languages: ["C#"]
languagePcts: [100]
stars: 12
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2022-02-03T19:32:18Z"
lastCommitAt: "2026-12-21T19:50:43Z"
lastReleaseAt: "2026-12-11T00:07:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 71
maintainers: ["mikeoliphant"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea5e0c91af89f294fcd92f94f678048256f81d9f1bc844b81770437fec9fd283/mikeoliphant/UILayout"
---

# UILayout

UILayout is a simple, performant, layout-based, cross-platform user interface library for .NET languages. It began as the UI framework for [my games](https://www.facebook.com/nostaticsoftware/) back in the day - starting on XBOX Indie Games, and moving on from there to XBOX, Nintendo, PlayStation and Steam and mobile platforms. It has become the UI framework for most of my cross-platform app development. 

# Platforms Supported

UILayout draws with either MonoGame (GPU) or SkiaSharp (CPU), on .NET 10. Apps open a window with `LayoutWindow`, or
run inside another application's window (an audio plugin editor, for example).

Tested platforms:
- Windows x64
- Linux x64 (X11)
- Android (MonoGame)

macOS (Apple Silicon) support is new and experimental: `LayoutWindow` apps only, not yet inside another application's window. I don't have a Mac to test on, so if you try it, please open an issue with how it went.
