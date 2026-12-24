---
repo: "judevincy/sky-above"
name: "sky-above"
description: "Live \"planes over my house\" radar for Home Assistant"
readmeQualityOk: true
url: "https://github.com/judevincy/sky-above"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["custom-card", "flight-radar", "hacs", "home-assistant", "lovelace"]
stars: 20
forks: 0
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-12-22T09:16:39Z"
lastCommitAt: "2026-12-24T10:49:30Z"
lastReleaseAt: "2026-12-22T15:32:12Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 26
maintainers: ["claude", "judevincy"]
openGraphImageUrl: "https://opengraph.githubassets.com/3bc7c718aec32944b82cc8ba2ac8ca215bbb3e5feb469e59cc2de32675c7d2df/judevincy/sky-above"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/judev"]
---

# ✈️ Sky Above

[<img src="https://raw.githubusercontent.com/judevincy/sky-above/HEAD/docs/buymeacoffee.png" alt="Buy me a coffee" width="220">](https://buymeacoffee.com/judev)

**A live radar of the planes over your house.**<br>
Airline, private, military and police aircraft on one Home Assistant card. No accounts or API keys.

[Features](#features) · [Install](#install) · [Alerts](#5-set-up-phone-alerts) · [Troubleshooting](#troubleshooting) · [Notes](#notes) · [Support](#support)

Based on an original idea and spec by **Jeremy Igoe**. Built with Claude.

## Features
- Radar and flight list: airline, private, military, police, air ambulance
- Range buttons (7, 14, 29, 58 miles), plus mouse-wheel and pinch zoom (double-click to reset)
- Tap a plane for details and a live map link
- Compass mode (needs HTTPS and a phone with a compass)
- Map layer under the radar (OpenStreetMap tiles), with a MAP ON/OFF button. Set `map: false` in the card config to disable it; the tile server sees your area to about 1 km
- Compact phone layout
- Phone alerts for police or military aircraft within 14 miles (with the range at 14 miles or more)
