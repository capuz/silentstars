---
repo: "SniperOfTDM/ArbitalStar"
name: "ArbitalStar"
description: "Native C++20 3D spatial audio music player for Android powered by MIT KEMAR HRTF binaural synthesis, Google Oboe, and Glass-Clay Jetpack Compose UI."
readmeQualityOk: true
url: "https://github.com/SniperOfTDM/ArbitalStar"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [88]
topics: ["android", "binaural-audio", "cpp20", "dsp", "hrtf", "jetpack-compose", "kotlin", "music-player", "oboe", "spatial-audio"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-09T14:04:36Z"
lastCommitAt: "2026-12-16T16:41:42Z"
lastReleaseAt: "2026-12-15T17:36:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 50
maintainers: ["SniperOfTDM"]
openGraphImageUrl: "https://opengraph.githubassets.com/a720a84e0389778978ea1fa4886e3c15bc5bf1cf40d7f89ca650715db78f84b5/SniperOfTDM/ArbitalStar"
---

&nbsp;|&nbsp;
  &nbsp;|&nbsp;
  &nbsp;|&nbsp;
  &nbsp;|&nbsp;
  &nbsp;|&nbsp;

ArbitalStar decodes local audio with Android's NDK `AMediaCodec`, runs its own 32-bit float DSP graph at 48 kHz in C++20, and outputs straight through Google Oboe. Headphones are recommended for the 3D binaural stage, though there is a speaker preview toggle if you just want to test the controls.

Download the latest signed APK from [GitHub Releases](https://github.com/SniperOfTDM/ArbitalStar/releases/latest), or check [`app/src/main/cpp/`](https://github.com/SniperOfTDM/ArbitalStar/blob/HEAD/app/src/main/cpp/) if you are mainly here for the native audio code.

## Features

## Interface

ArbitalStar supports two full themes that you can flip between at any time from the Settings hub:

1. **Glass-Clay**: Smoked dark glass cards with directional specular rims, warm ivory active controls, ambient album-art gradients, and a curved orbital navigation wheel.
2. **Liquid Glass**: Pure OLED black background, frosted backdrop refraction on floating controls and wheel tiles, dynamic accent colors with automatic light/dark foreground contrast, and an optional 5-tab floating bottom navigation bar.
