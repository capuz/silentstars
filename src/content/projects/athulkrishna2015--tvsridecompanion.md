---
repo: "athulkrishna2015/TVSRideCompanion"
name: "TVSRideCompanion"
description: "Open-source companion app for TVS SmartXonnect clusters — mirrors navigation from any maps app over Bluetooth LE. No account, no TVS server, no INTERNET permission."
readmeQualityOk: true
url: "https://github.com/athulkrishna2015/TVSRideCompanion"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [92]
stars: 17
forks: 18
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-11T17:15:11Z"
lastCommitAt: "2026-12-20T09:38:41Z"
lastReleaseAt: "2026-12-20T09:41:47Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 59
maintainers: ["ten24bytes", "github-actions[bot]", "athulkrishna2015"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0b47c33cfaa5d30e1849180215415f33804f0bf07cfbf5537712594011937e9/athulkrishna2015/TVSRideCompanion"
discussionCount: 5
---

# TVSRide

A third-party companion app for **TVS SmartXonnect** vehicles — Ntorq, Jupiter,
Apache, Raider, iQube. Speaks the instrument cluster's Bluetooth LE protocol
directly and mirrors turn-by-turn navigation from **whatever maps app you
already use**, with **no TVS account, no TVS servers, and no telemetry upload**.

```
Google Maps / MapMyIndia / Organic Maps / Waze
        │  (notification, read-only)
        ▼
  NotificationListenerService  ──►  pictogram + text  ──►  BLE  ──►  cluster
```

Network access (`INTERNET`) is used only by in-app navigation: OpenStreetMap
tiles, Nominatim search and OSRM routing against fixed public hosts, with no
account or API key. It never contacts TVS or uploads data, and
contact/call-log data stays on the device.

---

## Status

Current release: **v4.2.0** (versionCode 62, 2026-12-20) — on the
[Releases page](https://github.com/athulkrishna2015/TVSRideCompanion/releases/latest);
how releases are made is in [docs/RELEASING.md](https://github.com/athulkrishna2015/TVSRideCompanion/blob/HEAD/docs/RELEASING.md).
