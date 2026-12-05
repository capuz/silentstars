---
repo: "plutonlabs/neat"
name: "neat"
description: "A lightweight, native Windows browser built with WinUI 3 + WebView2. Vertical/horizontal tabs, focus mode, and built-in adblock-rust content blocker."
readmeQualityOk: true
url: "https://github.com/plutonlabs/neat"
homepage: "https://theplutoncompany.pages.dev/"
language: "C#"
languages: ["C#"]
languagePcts: [86]
topics: ["adblock", "browser", "chromium", "chromium-browser", "open-source", "open-source-project", "vertical-tabs", "webview2", "winui3", "winui3-app"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-06T05:01:40Z"
lastCommitAt: "2026-12-05T12:28:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 58
maintainers: ["plutonlabs", "vinhdubaii", "frpboy"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e82e4d3e4b817b4caa0aac7d04d711add84379854cc705f77f392622130cc65/plutonlabs/neat"
---

# NEAT Browser

A browser built with WinUI 3 and WebView2, with a vertical tab sidebar.

**Status:** phase W6.2, window colour. The window gradient is generated from one
hue. The palette button at the foot of the sidebar opens a menu with a colour
square (across is the hue, down is the brightness; drag the dot), a Dark/Light
switch and ready-made hues. The choice is saved.

## Requirements

- Windows 10 1809 or newer, x64
- .NET 8 SDK

The Windows App SDK runtime, the .NET runtime and the WebView2 runtime are all
bundled, so nothing else needs to be installed to run a published build.

## Build

```powershell
dotnet restore src/neat/neat.csproj -p:Platform=x64
dotnet build   src/neat/neat.csproj -c Release --no-restore -p:Platform=x64
```

Always pass `-p:Platform=x64`.

## Get a runnable build from GitHub

Every push to `main` runs the **Build** workflow. Open the run on the
**Actions** tab and download the `neat-win-x64` artifact. Unzip it and run
`neat.exe`. The first restore is slow because the bundled WebView2 runtime is
about 250 MB.

## Layout

Folder and file names are lowercase, in the style of large browser codebases.
