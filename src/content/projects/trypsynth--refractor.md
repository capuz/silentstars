---
repo: "trypsynth/refractor"
name: "refractor"
description: "Speech, braille and screen reader output for .NET through prism, with Native AOT support."
readmeQualityOk: true
url: "https://github.com/trypsynth/refractor"
language: "C#"
languages: ["C#"]
languagePcts: [88]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-09-22T04:00:15Z"
lastCommitAt: "2026-12-20T14:55:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 41
maintainers: ["trypsynth", "Menelion"]
openGraphImageUrl: "https://opengraph.githubassets.com/6437e6b883f7bfa9b0c01c8c792e90ca6ed414249bc6398867c207bb0bb540c9/trypsynth/refractor"
---

# Refractor

.NET bindings to [prism](https://github.com/ethindp/prism), which puts screen readers and speech engines behind one API, on Windows, macOS, iOS, Linux and Android. On Windows that means NVDA, JAWS, ZoomText, SAPI, OneCore, UI Automation and more. On macOS and iOS it means VoiceOver and AVSpeech, on Linux Speech Dispatcher and Orca, and on Android the running screen reader and Android text to speech. Refractor covers the whole prism C API. It works with Native AOT, and links prism into the executable so that it ships as one file.

The guide and API reference are at [trypsynth.github.io/refractor](https://trypsynth.github.io/refractor).

## Quick start

```csharp
using Refractor;

using Prism prism = new();
using Backend backend = prism.CreateBest();
backend.Speak("Hello from .NET!");
```

`CreateBest` picks the highest priority backend that starts. When a screen reader is running, that is the screen reader, so speech goes through the user's own voice and settings. Otherwise it falls back to a system voice.
