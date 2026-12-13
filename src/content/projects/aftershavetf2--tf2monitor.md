---
repo: "aftershavetf2/TF2Monitor"
name: "TF2Monitor"
description: "TF2Monitor helps you organize lists of users and remember playing history"
readmeQualityOk: true
url: "https://github.com/aftershavetf2/TF2Monitor"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["tf2"]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2024-05-14T14:48:16Z"
lastCommitAt: "2026-12-13T18:16:01Z"
lastReleaseAt: "2026-12-13T16:33:42Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 78
maintainers: ["aftershavetf2"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e2ff244a2c05aad7f34760b954b2d6c857d7b2e4bba3117b80ab14909dcd740/aftershavetf2/TF2Monitor"
---

# TF2Monitor


An application to be run along when you are playing Team Fortress 2.

- View public info about the players you play with:
- Flag players and add personal notes. TF2Monitor saves both in `player-markings.json` and migrates existing markings and notes automatically. Use the File menu to import or export a JSON backup.
- Automatically votekick cheaters and bots (configurable in settings)

## Lobby reports

TF2Monitor saves a text report in `lobbies/` when you change maps, disconnect, or close TF2Monitor normally. Each report includes the players seen, SteamHistory links, available SourceBans and TF2BD information, a timeline, and observed kills and deaths by team. Reports stay on your machine and include the chat visible to your TF2 client.

# Screenshot

## Scoreboard tab



## Overview tab



# Getting Started

There are pre-compiled binaries you can use, but you can compile TF2Monitor yourself if you like. The pre-compiled binaries can be found here: https://github.com/aftershavetf2/TF2Monitor/releases

## Configuration

1. Start Steam. If Steam is running your SteamID is read from the Windows registry if you are on Windows.
