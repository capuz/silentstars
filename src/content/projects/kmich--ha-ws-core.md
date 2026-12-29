---
repo: "kmich/ha_ws_core"
name: "ha_ws_core"
description: "Home Assistant integration for personal weather stations: frost point, heat stress, ET₀ irrigation, fire danger, and rain, frost and gust chances learned from your own station."
readmeQualityOk: true
url: "https://github.com/kmich/ha_ws_core"
homepage: "https://kmich.github.io/ha_ws_core/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["custom-integration", "hacs", "home-assistant", "weather", "weather-station", "evapotranspiration", "fire-weather-index", "lightning-detection", "nowcasting", "personal-weather-station"]
stars: 53
forks: 9
openIssues: 1
closedIssues: 105
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-02-15T18:37:26Z"
lastCommitAt: "2026-12-29T17:50:47Z"
lastReleaseAt: "2026-05-19T05:16:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 51
maintainers: ["kmich", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c038c0aeeef5d1a58fbd1cb62e01de504cec0647f76075f04a389141480d9942/kmich/ha_ws_core"
discussionCount: 4
---

# Weather Station Core (`ws_core`)

A Home Assistant integration for personal weather stations. It reads the temperature, humidity, pressure, wind and rain sensors your station already provides and calculates the things you'd actually automate on: frost point, heat stress, evapotranspiration for irrigation, fire danger, a barometric outlook, and short-term rain, frost and gust chances learned from your own station's history.

Derived values are calculated inside Home Assistant. By default ws_core also fetches a weather forecast and runs an hourly sanity check against Open-Meteo; both can be turned off, and every other internet feature is opt-in. The [data and privacy table](#data-and-privacy) lists them all.
