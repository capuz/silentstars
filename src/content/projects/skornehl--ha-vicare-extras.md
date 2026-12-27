---
repo: "skornehl/ha-vicare-extras"
name: "ha-vicare-extras"
description: "Home Assistant integration: the Viessmann ViCare API features the core vicare integration does not expose - read from its cache, no extra API calls"
readmeQualityOk: true
url: "https://github.com/skornehl/ha-vicare-extras"
language: "Python"
languages: ["Python"]
languagePcts: [91]
topics: ["hacs", "home-assistant", "vicare", "viessmann"]
stars: 7
forks: 0
openIssues: 2
closedIssues: 5
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-10-12T19:31:41Z"
lastCommitAt: "2026-12-27T18:25:46Z"
lastReleaseAt: "2026-10-26T08:03:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 93
undervaluedScore: 55
maintainers: ["skornehl"]
openGraphImageUrl: "https://opengraph.githubassets.com/d40ba1b5bec45961f6ea54b1fb0f5fc3fd0e8a2dcdeb1302fab3e121823efb4c/skornehl/ha-vicare-extras"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/skornehl", "CUSTOM:https://paypal.me/Kornehl"]
---

# ViCare Extras

Home Assistant custom integration that exposes the Viessmann ViCare API
features the core [`vicare`](https://www.home-assistant.io/integrations/vicare/)
integration does not turn into entities - for example heat production,
malfunction state and device messages, burner stop reasons, DHW hygiene
(legionella protection), holiday programs and schedules.

It is an **add-on to the core integration, not a replacement**:

- no login of its own - it reuses the core ViCare config entry
- **no API calls of its own** - it reads the feature payload the core
  integration already fetched into PyViCare's cache. The free Viessmann API
  tier allows roughly 1450 calls per day, which the core integration
  already uses up almost completely with three devices, so any extra
  polling would hit the rate limit
- entities are attached to the existing ViCare devices
