---
repo: "TelosNox/noxcast"
name: "noxcast"
description: "Transparent PV generation forecast for Home Assistant – physics, learned shading, weather irradiance"
readmeQualityOk: true
url: "https://github.com/TelosNox/noxcast"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [74, 26]
topics: ["forecast", "hacs", "home-assistant", "homeassistant-integration", "pv", "solar"]
stars: 12
forks: 1
openIssues: 3
closedIssues: 21
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-11T16:49:29Z"
lastCommitAt: "2026-12-20T14:54:27Z"
lastReleaseAt: "2026-11-07T00:55:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 55
maintainers: ["TelosNox", "florismetzner"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad7ad7e27492c385be5f4f7b20f4e6e9795abb3127db25168de073091b9966f2/TelosNox/noxcast"
---

# Noxcast

**English** | [Deutsch](https://github.com/TelosNox/noxcast/blob/HEAD/README.de.md)

**A PV forecast for Home Assistant that learns your installation and explains every number.**

Noxcast forecasts what your solar modules will produce today and in the next days, hour by hour. It starts from
solar geometry and the weather forecast, learns from your own measurements what your installation really does
(efficiency, shade from trees and houses, reflection, heat), and shows for every hour how the number came about.
Optional: a house load forecast, a battery simulation and the best time for the washing machine.

**You need** Home Assistant 2026.10 or newer, a power sensor of your PV and the tilt, azimuth and peak power of the
modules ([more](#what-you-need)). Everything else is optional.

**Status:** version 0.x: stable releases, still young. While the version starts with 0, a minor version can bring
breaking changes; each one is marked in the [changelog](https://github.com/TelosNox/noxcast/blob/HEAD/CHANGELOG.md) with what you have to do. All screenshots show demo data.
