---
repo: "Mahadi-Siraj/WinOrbit"
name: "WinOrbit"
description: "Free, open-source Dynamic Island, Control Centre, launcher and liquid-glass widgets for Windows 10/11. Light on RAM and CPU, zero telemetry."
readmeQualityOk: true
url: "https://github.com/Mahadi-Siraj/WinOrbit"
homepage: "https://github.com/Mahadi-Siraj/WinOrbit/releases/latest"
language: "C#"
languages: ["C#"]
languagePcts: [98]
topics: ["desktop-customization", "dotnet", "dynamic-island", "launcher", "liquid-glass", "open-source", "privacy", "rainmeter-alternative", "widget", "windows"]
stars: 42
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 8
createdAt: "2026-11-18T10:22:31Z"
lastCommitAt: "2026-12-26T10:30:30Z"
lastReleaseAt: "2026-12-26T10:08:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 35
maintainers: ["Mahadi-Siraj"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1462639160/19f3afa6-3016-4838-94d1-b14f35f38512"
discussionCount: 0
---

## New in 3.0

Everything new, one line each, is in the [release notes](https://github.com/Mahadi-Siraj/WinOrbit/releases/latest).

## More screenshots

### Make it yours

---

## Why WinOrbit

People stack half a dozen tools to make Windows feel modern — a Dynamic Island app, Rainmeter, a volume-flyout replacement, a clipboard manager, a launcher, a night-light toggle. WinOrbit replaces them with **one** native app:

* **Featherweight.** Under 0.1 % CPU at idle with the default settings. Private memory (everything WinOrbit has reserved, the stricter measure) was about 105 MB with the default settings and about 270 MB, with more just after the start, on a full setup with live glass, all island tabs and a desktop full of widgets, measured 26 December 2026. Live glass over a moving wallpaper also costs processor time: about 1.3 % on the test PC ([test report](https://github.com/Mahadi-Siraj/WinOrbit/blob/HEAD/docs/TEST-REPORT.md)). Native WPF on .NET 10 — no Electron, no WebView, **no third-party packages**. Almost everything is event-driven: Windows tells WinOrbit when something changes.
