---
repo: "andrew-codechimp/tsmart_ha"
name: "tsmart_ha"
description: "New Tesla T-Smart and other EUROICC water heaters Home Assistant integration"
readmeQualityOk: true
url: "https://github.com/andrew-codechimp/tsmart_ha"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hacs", "home-assistant", "hacs-integration"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 9
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2024-03-16T08:52:59Z"
lastCommitAt: "2026-12-07T14:00:44Z"
lastReleaseAt: "2025-04-30T16:01:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 67
maintainers: ["andrew-codechimp", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/772924333/a4bc3f29-a245-4ceb-a7d2-3c8df8be05e2"
fundingLinks: ["GITHUB:https://github.com/andrew-codechimp", "BUY_ME_A_COFFEE:https://buymeacoffee.com/codechimp"]
---

# Tesla T-Smart thermostat Home Assistant integration

This integration supports Tesla T-Smart and other branded water heaters made by EUROICC.

The integration provides a climate control with preset modes, current temperature sensor, a binary sensor for the relay, and a restart button.

Error and warning binary problem sensors (on when there's a problem) with attributes for error/warning codes are also provided for diagnostic purposes.

An anti-legionella diagnostic sensor shows when the automatic anti-legionella cycle is running. Anti-legionella cannot be disabled; it runs on the device automatically when your water temperature has not been sufficient to kill the bacteria, provided the T-Smart is not off.

Additional binary sensors for each error and warning are available but disabled by default.

A synchronise time button is available if you use the inbuilt schedules and the time of the device drifts, but you do not have your thermostat internet facing to time sync automatically. This is disabled by default.

A smart mode state diagnostic sensor and a reset smart mode button are available if you use the T-Smart inbuilt smart mode. These are disabled by default.
