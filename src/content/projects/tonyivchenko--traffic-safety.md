---
repo: "TonyIvchenko/traffic-safety"
name: "traffic-safety"
description: "Live road risk assessment for traffic incidents"
readmeQualityOk: true
url: "https://github.com/TonyIvchenko/traffic-safety"
homepage: "https://roadriskmonitor.us"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["ml", "roadsafety"]
stars: 12
forks: 13
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-05-04T22:43:37Z"
lastCommitAt: "2026-12-09T03:58:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 76
undervaluedScore: 59
maintainers: ["TonyIvchenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c76eb64c7e02132620e5548c43280577ff0a2cdf6e83de2de8b1056c14b9e5a/TonyIvchenko/traffic-safety"
---

# Traffic Safety

US-wide traffic incident risk modeling and map overlay design.

This app is self-contained. You can run it directly with:

```bash
python src/main.py
```

## Current Build

The current standalone app includes:

- an offline nationwide baseline trained from `FARS` fatal-crash data
- hourly NOAA `ISD-Lite` weather joins for training
- a weekly overlay generated from model output plus station climatology fallback
- a manual predictor tab that uses climatology when live weather is not requested
- a live predictor tab and `/api/live-risk` endpoint that can use:
  - `NWS` first, with no API key
  - `OpenWeather` if `TRAFFIC_SAFETY_ENABLE_OPENWEATHER=1` and `OPENWEATHER_API_KEY` is set
  - `Tomorrow.io` if `TRAFFIC_SAFETY_ENABLE_TOMORROW_IO=1` and `TOMORROW_IO_API_KEY` is set

If you want the interactive map basemap, set `GMAPS_API_KEY` first:

```bash
export GMAPS_API_KEY=your_google_maps_key
python src/main.py
```

The goal here is not a one-state demo. The goal is a nationwide system that can:
