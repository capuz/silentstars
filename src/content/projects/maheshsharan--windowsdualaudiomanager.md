---
repo: "MaheshSharan/WindowsDualAudioManager"
name: "WindowsDualAudioManager"
description: "A lightweight application that allows Windows users to output audio to multiple devices simultaneously, with individual volume control for each output."
readmeQualityOk: true
url: "https://github.com/MaheshSharan/WindowsDualAudioManager"
language: "C#"
languages: ["C#"]
languagePcts: [97]
stars: 13
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-11T19:32:53Z"
lastCommitAt: "2026-12-22T10:36:00Z"
lastReleaseAt: "2026-07-09T05:52:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 60
undervaluedScore: 35
maintainers: ["MaheshSharan"]
openGraphImageUrl: "https://opengraph.githubassets.com/31a9b076bc4af9848a10cc1ca263075d9ce068e7426d945ba8fe0a6e15e93fa3/MaheshSharan/WindowsDualAudioManager"
---

# Windows Dual Audio Manager

Play your PC's audio on several devices at once: speakers, headphones, HDMI, Bluetooth.

## Use

1. Open the app. The top of the window shows the Windows default output.
2. Switch on the other devices you want to hear.
3. If one plays ahead of the rest, raise its delay.

Closing the window keeps audio playing. To quit, right-click the tray icon.

## Install

Download the installer from the [releases page](https://github.com/MaheshSharan/WindowsDualAudioManager/releases). It is not code signed, so Windows may warn before running it.

## Bluetooth delay

Bluetooth plays later than wired devices, and the app cannot delay the Windows default device. Set the Bluetooth device as default, then add delay to the wired ones.

## Build

Needs Windows 10 or 11, [Rust](https://rustup.rs), Microsoft C++ Build Tools and WebView2.

```powershell
cargo build --release --manifest-path app\Cargo.toml
```

The app is written to `app\target\release\audiodual-app.exe`. Its log is in `%APPDATA%\io.github.maheshsharan.audiodual\app.log`.

## Develop

`engine` holds audio capture and routing, `app` the window and tray.
