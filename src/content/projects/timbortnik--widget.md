---
repo: "timbortnik/widget"
name: "widget"
description: "Source-available Android weather widget — home-screen meteogram with 48-hour and 7-day forecasts. No ads, no tracking, no account. Powered by Open-Meteo"
readmeQualityOk: true
url: "https://github.com/timbortnik/widget"
homepage: "https://play.google.com/store/apps/details?id=org.bortnik.meteogram"
language: "Dart"
languages: ["Dart", "Kotlin"]
languagePcts: [59, 37]
topics: ["android", "android-widget", "flutter", "forecast", "home-widget", "kotlin", "material-you", "meteogram", "no-tracking", "open-meteo"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-01T11:15:08Z"
lastCommitAt: "2026-12-27T15:00:02Z"
lastReleaseAt: "2026-04-19T12:49:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 66
maintainers: ["timbortnik", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9996df762e024585ba38e418e08d0419278d259db4b4bebc1f982c70972f68f9/timbortnik/widget"
---

# Meteograph

Source-available Android weather widget that puts a detailed forecast directly on
your home screen — no ads, no tracking, no account. Choose a 48-hour or 7-day
meteogram with temperature, precipitation, and daylight on a single glanceable
chart. Powered by the free Open-Meteo API.

       src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png">

## Features

- **Two home-screen widgets**: 48-hour chart (46h forecast + 6h past) and
  7-day chart, both rendered natively via AndroidSVG
- **Meteogram chart** with:
  - Temperature line with gradient fill
  - Precipitation bars
  - Daylight intensity (computed from cloud cover and sun position)
  - Current time marker
  - Weekday labels (weekly) / hour labels (48h)
- **Smart refresh**:
  - Foreground timer checks every minute for stale data (>15 min) and
    redraws at half-hour boundaries
  - AlarmManager (~15 min inexact) catches up on device wake
  - WorkManager periodic task (~30 min) with network-connected constraint
  - BOOT_COMPLETED refresh on device restart
  - Event-driven updates (screen unlock, network change, locale/timezone change)
- **Flexible location**:
  - GPS with…
