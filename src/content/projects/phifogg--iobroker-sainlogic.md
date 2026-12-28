---
repo: "phifogg/ioBroker.sainlogic"
name: "ioBroker.sainlogic"
description: "An IoBroker Adapter for Sainlogic based weather stations"
readmeQualityOk: true
url: "https://github.com/phifogg/ioBroker.sainlogic"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
topics: ["iobroker-adapter", "weather-station", "elv", "sainlogic"]
stars: 24
forks: 18
openIssues: 7
closedIssues: 182
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2020-04-23T17:29:22Z"
lastCommitAt: "2026-12-28T16:14:49Z"
lastReleaseAt: "2021-05-18T19:29:08Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 97
undervaluedScore: 69
maintainers: ["phifogg", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/051c49cc5c4e5bf1239e7c0146ceb712434326569dfed372c548ab9aa0e65f39/phifogg/ioBroker.sainlogic"
---

# ioBroker.sainlogic

## sainlogic adapter for ioBroker

Read data from a sainlogic based weather station

## Supported devices

Basically any device working with the sainlogic hardware, the firmware usually reports as 'EasyWeather Vx.x.x'.

Known working devices:

1. ELV WS980Wifi
1. Eurochron EFWS2900 (Listener mode only)
1. Froggit WH400SE
1. Froggit DP1500 (Ecowitt protocol only)
1. Sainlogic WS3500 (Listener mode only)
1. WH51 Moisture sensor
1. Ecowitt GW1000
1. Froggit WH3000SE (Listener mode only)
1. Ecowitt WS3900A (Listener mode, Ecowitt protocol)

## Usage

The adapter supports two modes to show data of your weather station:

- **Listener mode**: the weather station pushes its data to the adapter (WeatherUnderground or Ecowitt protocol).
- **Scheduler mode**: the adapter pulls the data from the weather station in a fixed interval (binary WS980 protocol).

Both modes can be active at the same time.
