---
repo: "kevinmadson026/firetv-remapper"
name: "firetv-remapper"
description: "A lightweight utility script to remap dedicated app buttons on your Amazon Fire TV Stick remote control to open your preferred custom applications."
readmeQualityOk: true
url: "https://github.com/kevinmadson026/firetv-remapper"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 11
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-10T10:46:05Z"
lastCommitAt: "2026-12-07T14:01:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 73
undervaluedScore: 44
maintainers: ["kevinmadson026"]
openGraphImageUrl: "https://opengraph.githubassets.com/f98084390132211192149c53765f815e20e12f99acdf5cfd59e2c13de018560b/kevinmadson026/firetv-remapper"
---

# Fire TV Remote Button Remapper

A utility for remapping the dedicated buttons on a Fire TV remote to launch apps of your choice.

## Features

- **Fully customizable:** Change the app launched by each dedicated button, or inspect remote-control event codes and configure additional buttons.

- **Auto-Preservation:** This script is capable of running continuously because it has a built-in watchdog that eliminates the need for other monitoring methods.
  
- **Default button mappings:**

  Prime Video opens YouTube (`com.google.android.youtube.tv`);
  
  Netflix opens Kodi
( `org.xbmc.kodi`);

  Disney+ opens VLC
(`org.videolan.vlc`);

  Hulu opens Downloader (`com.esaba.downloader`);
  
  and the TV button opens Recent Apps.

## How It Works

`firetv-remapper.sh` runs on the Fire TV and listens for remote-control events. When it detects a configured button press, it closes the original app and launches the app mapped to that button. ADB is used to transfer the script, start the service, and inspect its state and log.
