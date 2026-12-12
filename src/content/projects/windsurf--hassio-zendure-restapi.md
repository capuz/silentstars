---
repo: "windsurf/hassio-zendure-restapi"
name: "hassio-zendure-restapi"
description: "100% local Home Assistant integration for Zendure SolarFlow batteries: zero-export control every second, HomeWizard, YouLess and Shelly P1 meters, and price control for dynamic tariffs with a day plan over Nord Pool, EPEX Spot and other providers."
readmeQualityOk: true
url: "https://github.com/windsurf/hassio-zendure-restapi"
homepage: "https://community.home-assistant.io/t/zendure-restapi-local-zero-export-control-for-solarflow-batteries/1029076"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hacs", "home-assistant", "solarflow", "zendure", "homewizard", "home-battery", "p1-meter", "youless", "zero-export", "hacs-integration"]
stars: 25
forks: 5
openIssues: 12
closedIssues: 21
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-08-17T11:08:02Z"
lastCommitAt: "2026-12-12T18:51:18Z"
lastReleaseAt: "2026-11-04T06:19:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 92
undervaluedScore: 49
maintainers: ["windsurf", "Noxeus"]
openGraphImageUrl: "https://opengraph.githubassets.com/54c7f8f39a03ee61d8c24c5c9ac37beccef6af3a95b628e3bf5d212c77167aca/windsurf/hassio-zendure-restapi"
discussionCount: 12
---

# Zendure RestAPI – Home Assistant Integration

🇳🇱 [Nederlandse versie](https://github.com/windsurf/hassio-zendure-restapi/blob/HEAD/README.nl.md) · 🇩🇪 [Deutsche Version](https://github.com/windsurf/hassio-zendure-restapi/blob/HEAD/README.de.md)

**Your Zendure SolarFlow battery in Home Assistant, 100% local, in three steps.** No cloud account, no MQTT broker, no YAML packages to copy. Install it from HACS, add your battery, pick a mode: that's it.

**🎯 What this integration aims at.** Two goals, weighed against each other. The lowest bill: hold the grid at zero, so nothing is spilled to the grid that the battery could have stored and nothing drawn from it that the battery could have delivered. The lowest cost per kWh delivered: a battery is an investment that wears with every relay switch, every turn and every watt lost in conversion, so the same hardware should deliver as many kWh as it can over its life.
