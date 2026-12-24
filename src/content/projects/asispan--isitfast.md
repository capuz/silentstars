---
repo: "asispan/isitfast"
name: "isitfast"
description: "Internet speeds at cafes & coworking spots, tested where you sit — isitfast.cloud"
readmeQualityOk: true
url: "https://github.com/asispan/isitfast"
homepage: "https://isitfast.cloud"
language: "Python"
languages: ["Python"]
languagePcts: [74]
topics: ["bengaluru", "coworking", "fastapi", "google-maps", "speed-test", "wifi"]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T06:11:20Z"
lastCommitAt: "2026-12-24T10:45:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 33
maintainers: ["asispan"]
openGraphImageUrl: "https://opengraph.githubassets.com/b58c8218c9be345d4a6deff435cf9382eff3f7cdcc21759f1095a35e091f428f/asispan/isitfast"
---

# isitfast.cloud

A map of cafes and coworking spaces showing the internet numbers that matter if you want to work from one:
WiFi and mobile-data speeds, tested in the browser by people who were actually there.

**Live: https://isitfast.cloud**

| Web | Mobile |
|---|---|
|  |  |
|  |  |

## What it shows

| In the panel | Source | Granularity | Freshness |
|---|---|---|---|
| **This place's WiFi** (latest down/up/ping, ISP, last tested) | Community tests run in the browser at the place | Per venue | Live |
| **Mobile data by carrier** | Community tests on mobile data; carrier from the visitor ASN that Cloudflare sees | Per venue | Live |
| **Mobile data (published)** (avg down/up/latency, tests, devices) | [Ookla Open Data](https://github.com/teamookla/ookla-open-data) mobile tiles, CC BY-NC-SA 4.0 | Zoom-16 tile (~610 m), all carriers combined; falls back to 3×3 tile avg | Quarterly |
| **Home/office broadband nearby** | Ookla Open Data fixed tiles | ~610 m tile | Quarterly |
| Place name, type, address (Google places) | Google Maps Places API, fetched live in the browser on open; never stored | Per venue | Live |
