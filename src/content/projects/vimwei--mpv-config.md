---
repo: "VimWei/mpv-config"
name: "mpv-config"
description: "Personal mpv config"
readmeQualityOk: true
url: "https://github.com/VimWei/mpv-config"
language: "Lua"
languages: ["Lua"]
languagePcts: [94]
stars: 22
forks: 0
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2024-10-08T00:47:58Z"
lastCommitAt: "2026-12-16T15:55:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 36
maintainers: ["VimWei"]
openGraphImageUrl: "https://opengraph.githubassets.com/25f42a71ee2c866ae44db5dfb90fd81ac8fb7320fa2ca15ef3b2faef44976c91/VimWei/mpv-config"
---

# Vimel's mpv portable_config

Following scripts are completely independent.

## touch.lua

* Function: Touch control support for mpv via RDP.
    - Tap gestures: Left 20% → sub-seek -1 or seek -5; Center 60% → play/pause; Right 20% → sub-seek +1 or seek +5.
    - Swipe gestures: Horizontal drag → seek (proportional to duration); Vertical drag left half → playback speed; Vertical drag right half → volume.

## dump-info.lua

* Function: Dump file info (same as pressing I) to a text file next to the video.
* Hotkey: Ctrl + I

## dualsubs-init.lua

* Function: Automatically load dual subtitles on startup.
* dualsubs-init.conf: Primary and secondary subtitle language preferences.

## dualsubs-swap.lua

* Function: Quickly swap positions of primary and secondary subtitles.
* Hotkey: Alt + u

## dualsubs-reload.lua

* Automatically reload external subtitle when updated without changing the current subtitle display track.

## dualsubs-creat.lua

* Function:
    - Create bilingual ASS subtitles with pop movie style
    - Uses currently selected primary and secondary subtitles
    - Supports both external and embedded subtitles
* Hotkey: Shift + b
