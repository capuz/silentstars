---
repo: "prusuino/ha_swiss_transport"
name: "ha_swiss_transport"
description: "Live departure boards and saved connections for Swiss public transport in Home Assistant, with dashboard cards, delays and disruptions (transport.opendata.ch / search.ch)"
readmeQualityOk: true
url: "https://github.com/prusuino/ha_swiss_transport"
homepage: "https://smarthome-swiss.ch"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [69, 31]
topics: ["departure-board", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "opendata", "public-transport", "switzerland", "timetable", "fahrplan"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 5
recentReleases: 3
createdAt: "2026-07-19T20:16:39Z"
lastCommitAt: "2026-12-28T14:38:13Z"
lastReleaseAt: "2026-11-06T10:36:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 63
maintainers: ["prusuino", "sbaerlocher", "borismacek"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1305995938/6bc32664-c389-4e36-81d9-4468f4cbb88c"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/prusuino"]
---

# Swiss Transport

A Home Assistant custom integration for Swiss public transport, sourced from the free public **transport.opendata.ch** timetable API (no account required; it answers from the national timetable and real-time feed of opentransportdata.swiss). Two things it does:

- **Departure boards** — the live Abfahrtstafel of any station (train, tram, bus, ship, cableway).
- **Connections** — a saved route (from → to), e.g. your daily commute, showing the next departures with times, platforms, duration and transfers.
- **Optional real-time** — delays, cancellations and occupancy are on the board without an account; plug in a free [opentransportdata.swiss](https://github.com/prusuino/ha_swiss_transport#real-time-optional) token for delays to the second, platform changes and disruption messages.

Both come with a bundled Lovelace card styled like a station departure board, plus a dashboard strategy that assembles a complete departures dashboard for you.
