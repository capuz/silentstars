---
repo: "dust51490-spec/steam-engine"
name: "steam-engine"
description: "Home Assistant integration that keeps the Steam games on a Windows PC up to date and switches the PC on and off for it"
readmeQualityOk: true
url: "https://github.com/dust51490-spec/steam-engine"
language: "Python"
languages: ["Python", "PowerShell", "JavaScript"]
languagePcts: [51, 26, 23]
topics: ["hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "homeassistant", "mqtt", "steam", "wake-on-lan"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-11-21T08:45:10Z"
lastCommitAt: "2026-12-05T12:11:53Z"
lastReleaseAt: "2026-12-04T17:09:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 42
maintainers: ["dust51490-spec", "rc0923"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3d660e54c89e93001d5e6db1ce96335c68822a42962aab1a0fd449bed59ba24/dust51490-spec/steam-engine"
---

# Steam Engine

Home Assistant integration that keeps the Steam games on a Windows PC up to date and switches the PC
on and off for it.

- Checks your installed Steam games for updates every hour and has the Steam client install them, also
  games you bought on another device (optional).
- Wakes the PC when there is work to do (Wake-on-LAN box, smart plug, script, anything with a
  button or switch in Home Assistant) and shuts it down again once it has been idle long enough.
- Asks by push notification whether to shut down a PC that someone started by hand and then left
  idle, and never shuts down while Steam downloads, a game runs, a plugin needs the PC or a stream
  is connected.
- Pushes with buttons: install all updates, delete a large game when space runs out, shut down.
- A dashboard card of its own: your Steam library with its artwork, updates, installs and the PC's
  buttons, with no extra download.
- Optional active hours: automatic updates and installs only at a time of day you choose.
- Start a game from Home Assistant on a switched-off PC: it wakes, skips the lock once (optional)
  and the game is running when you sit down.
