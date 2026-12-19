---
repo: "chefranov/mhi2-au37x-carplay"
name: "mhi2-au37x-carplay"
description: "CarPlay map, route guidance and album art on the Audi Virtual Cockpit, plus MMI touchpad D-pad. MIB2 High, A3/S3/RS3 8V and Q2"
readmeQualityOk: true
url: "https://github.com/chefranov/mhi2-au37x-carplay"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["a3", "audi", "car", "fpk", "rgi", "carplay", "altscreen", "pdc", "q2"]
stars: 181
forks: 13
openIssues: 12
closedIssues: 91
watchers: 12
contributors: 2
recentReleases: 10
createdAt: "2026-08-31T07:15:11Z"
lastCommitAt: "2026-12-19T09:29:11Z"
lastReleaseAt: "2026-10-23T12:00:57Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 29
maintainers: ["chefranov"]
openGraphImageUrl: "https://opengraph.githubassets.com/7e6fbb77592a671bf9909dc77bab0c284fc142d6a2c26c9619d1abbe22f87e87/chefranov/mhi2-au37x-carplay"
fundingLinks: ["KO_FI:https://ko-fi.com/chefranov", "CUSTOM:https://send.monobank.ua/jar/HdecLxjBN"]
---

# MHI2 AU37x CarPlay patches

CarPlay additions for Audi MHI2 head units on the **`MHI2_ER_AU37x`** train:

- **CarPlay map in the Virtual Cockpit** — the phone's own navigation map (Apple Maps,
  Google Maps, Waze) in the cluster in place of the stock one, 30 fps, decoded by the
  head unit's video hardware. Follows the cluster's large, Sport and Classic views.
- **Route guidance** — CarPlay turn-by-turn maneuvers in the cluster's maneuver tile:
  the arrow, the distance, the street and lane guidance, drawn live in 3D.
- **Cover art** — CarPlay album artwork on the cluster's now-playing widget.
- **Touchpad → D-pad** — the MMI touchpad navigates CarPlay menus.
- **Maneuver arrow** fills blue as the turn gets closer. For the plain arrow:
  `touch /mnt/app/rgd_no_arrow_fill` and reboot.
- **Phone tab in the cluster** — CarPlay calls in the cluster's phone tab as with a
  Bluetooth phone: caller, call state and timer, accept, end, hold, mute, recents and
  favourites, signal and carrier. The **Tel** key and the phone menu go straight to
  CarPlay, and a **short press of the voice key** starts Siri.
