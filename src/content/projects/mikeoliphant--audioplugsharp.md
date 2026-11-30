---
repo: "mikeoliphant/AudioPlugSharp"
name: "AudioPlugSharp"
description: "Easily create audio plugins (VST3, CLAP) in C# .NET"
readmeQualityOk: true
url: "https://github.com/mikeoliphant/AudioPlugSharp"
language: "C#"
languages: ["C#", "C++"]
languagePcts: [60, 36]
topics: ["vst", "vst3", "audio", "plugin", "dotnet", "c-sharp", "dotnet-core", "wpf", "clap"]
stars: 230
forks: 23
openIssues: 2
closedIssues: 24
watchers: 18
contributors: 2
recentReleases: 0
createdAt: "2020-11-20T16:31:27Z"
lastCommitAt: "2026-11-30T15:17:04Z"
lastReleaseAt: "2024-03-18T17:37:36Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 98
undervaluedScore: 40
maintainers: ["mikeoliphant"]
openGraphImageUrl: "https://opengraph.githubassets.com/efa7391cd129985af6adfae446289468a4aaaf8fb6edf84956023bb7da358399/mikeoliphant/AudioPlugSharp"
---

# AudioPlugSharp
Easily create CLAP and VST3 audio plugins in C#

AudioPlugSharp lets you write audio plugins in C# and use them in DAWs on Windows and Linux, as CLAP and VST3 plugins. User interfaces can be created with [UILayout](https://github.com/mikeoliphant/UILayout) (Windows and Linux) or WPF (Windows only) - see [Plugin Editors](https://github.com/mikeoliphant/AudioPlugSharp/blob/HEAD/Docs/Editors.md).

# Current Release

**Note:** the packages on NuGet are for the previous version (0.7), which made Windows-only VST3 plugins. This version isn't on NuGet yet (**AudioPlugSharpBridge** isn't there at all): to use it now, build it from this repository - see [Building Instructions](#audioplugsharp-building-instructions).

NuGet packages are available:

[AudioPlugSharp](https://www.nuget.org/packages/AudioPlugSharp) (Needed for all plugins)

[AudioPlugSharpBridge](https://www.nuget.org/packages/AudioPlugSharpBridge) (Needed to load your plugin in a DAW - it creates the CLAP and VST3 plugin files)

[AudioPlugSharpWPF](https://www.nuget.org/packages/AudioPlugSharpWPF) (Also needed for WPF user interfaces)
