---
repo: "starise/komorebi-tray"
name: "komorebi-tray"
description: "A tray app to manage komorebi tiling window manager for Windows."
readmeQualityOk: true
url: "https://github.com/starise/komorebi-tray"
language: "AutoHotkey"
languages: ["AutoHotkey"]
languagePcts: [96]
topics: ["autohotkey", "autohotkey-v2", "hotkeys", "komorebi", "komorebi-tray", "virtual-desktop", "komorebi-launcher", "virtual-desktops"]
stars: 29
forks: 0
openIssues: 3
closedIssues: 15
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-06-02T21:56:06Z"
lastCommitAt: "2026-12-07T14:00:27Z"
lastReleaseAt: "2026-08-15T13:39:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 47
maintainers: ["starise"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/809506657/41e63c63-6908-42a5-aa5f-8afbedf66944"
---

# <img src="https://raw.githubusercontent.com/starise/komorebi-tray/HEAD/images/png/app.png" width="24"> Komorebi Tray

A tray app to manage komorebi tiling window manager for Windows.

- Switch between **multiple AutoHotkey profiles**.
- Show the current **workspace number** on tray icon.
- Show **workspace name** popup on workspace change.
- Start/Stop/Pause komorebi using the tray menu.
- Click on the tray icon to Pause/Resume komorebi.

Komorebi can be started, stopped and paused externally and the app will adjust accordingly: **it works independently from komorebi** and does not require any change to your current komorebi configuration (see [Quick start](#quick-start)).

If the app is already running but the connection with komorebi is lost, the app will wait for komorebi to start. If the app is started but komorebi has not been launched yet, the app will attempt to launch komorebi. This is useful if you want to use this app as a _launcher_ for Komorebi at Windows startup.

## Quick start

Install Komorebi Tray using the latest [MSI Windows Installer](https://github.com/starise/komorebi-tray/releases/latest) or **Scoop**.
