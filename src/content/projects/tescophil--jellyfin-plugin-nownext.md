---
repo: "tescophil/jellyfin-plugin-nownext"
name: "jellyfin-plugin-nownext"
description: "A Jellyfin plugin that adds a Now and Next channel surfing overlay and guide to the standard web client"
readmeQualityOk: true
url: "https://github.com/tescophil/jellyfin-plugin-nownext"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [78]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-17T05:03:32Z"
lastCommitAt: "2026-12-21T11:00:30Z"
lastReleaseAt: "2026-12-17T06:46:21Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 47
maintainers: ["tescophil", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fd854aa34f6e7971da015880b8bb247b5ddc5f1ddb9d1fd55545cb590ad9bf6/tescophil/jellyfin-plugin-nownext"
---

# Now and Next for Jellyfin

A channel-surfing mini guide for Live TV in the Jellyfin web client. While a channel is playing, a banner (or a full-screen TV guide) shows what's on now and next. Browse other channels and look ahead without leaving what you're watching, then press OK to switch.

## What it does

- **Now and next banner** across the bottom of the screen (90% of the width) with the channel logo, number and name, what's on now with its start time and a progress bar, and the next two programmes, all in one row. The selected programme takes half the row.
- **Full-screen TV guide:** press the blue button (G on a keyboard) to switch between the banner and a full-screen guide: a two-hour time grid of channels with the selected programme's details at the top and a line marking the time now. Up and Down change channel at the same time, Left and Right move from programme to programme, and the grid scrolls in half-hour steps. It only loads the channels and hours on screen, with the pages either side fetched quietly in the background, so it opens quickly even with hundreds of channels.
