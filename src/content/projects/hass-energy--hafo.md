---
repo: "hass-energy/hafo"
name: "hafo"
description: "Entity forecast"
readmeQualityOk: true
url: "https://github.com/hass-energy/hafo"
homepage: "https://hass-energy.github.io/hafo/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 20]
topics: ["custom-component", "home-assistant", "homeassistant", "integration", "python", "energy-management", "energy-optimization", "forecasting"]
stars: 22
forks: 6
openIssues: 2
closedIssues: 3
watchers: 3
contributors: 4
recentReleases: 1
createdAt: "2025-12-22T22:45:55Z"
lastCommitAt: "2026-12-26T22:43:10Z"
lastReleaseAt: "2026-12-26T22:47:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 80
undervaluedScore: 54
maintainers: ["TrentHouliston", "frenck"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1121381861/ba32f288-a3b7-491f-a4c2-d457ca1d7d52"
fundingLinks: ["GITHUB:https://github.com/hass-energy"]
discussionCount: 1
---

# HAFO - Home Assistant Forecaster

HAFO (Home Assistant Forecaster) is a custom integration that creates forecast helper sensors using various forecasting engines.
It transforms data from different sources into future predictions, making it easy to forecast values for sensors that don't have native forecast support.

## 🎯 Project Philosophy

HAFO follows the Unix philosophy: **do one thing and do it well**.

### What HAFO Does

- ✅ **Forecast generation** from multiple forecasting engines
- ✅ **Helper sensor creation** with forecast attributes
- ✅ **A likely range** around each forecast, from its 10% to its 90% point
- ✅ **Integration** with Home Assistant's sensor ecosystem

### What HAFO Doesn't Do

HAFO focuses exclusively on forecasting and **will not** add features outside this scope:

- ❌ **Energy optimization** - Use [HAEO](https://github.com/hass-energy/haeo) for that
- ❌ **Device control** - Use Home Assistant automations
- ❌ **External API integrations** - Use dedicated integrations for external forecast services

This focused approach means:
