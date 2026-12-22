---
repo: "Allram/com.fladby.exvent"
name: "com.fladby.exvent"
description: "Control your Exvent ventilation system via Homey and Modbus TCP"
readmeQualityOk: true
url: "https://github.com/Allram/com.fladby.exvent"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
stars: 5
forks: 4
openIssues: 0
closedIssues: 16
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2022-06-20T19:38:07Z"
lastCommitAt: "2026-12-22T10:17:25Z"
lastReleaseAt: "2025-02-28T09:33:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 86
maintainers: ["Allram", "magnustomte"]
openGraphImageUrl: "https://opengraph.githubassets.com/11282dff770d01d43e882ff8e2e3a1ae8bb734b49cb9ce2ebc0f8bea4b7a7c15/Allram/com.fladby.exvent"
---

# Exvent for Homey

Homey app to control and monitor Exvent **eWind** and **eAir** ventilation systems, and units with **EDA** automation behind a Freeway WEB adapter, over **Modbus TCP**.

## Features

- Live readings every 60 seconds: fresh/supply/extract/exhaust air temperatures, extract air humidity, heat recovery efficiency (supply and extract), how hard heat recovery and after-heating work, fan speed level, temperature setpoint and season
- Status and mode (Home / Away / Fireplace / Enhanced ventilation / Boost / Off), heating coil (running and enabled) and heat exchanger states, eco mode, A and B alarms with the active alarm as text, and days until filter change
- Control from the device UI or Flows: set mode, target temperature, eco mode and heating coil; boost as the device's quick action; reset the filter reminder under Maintenance
- Flow cards: actions (set mode, start boost or fireplace mode for a number of minutes, temperature, eco mode, heating coil, reset filter change reminder), conditions (mode, fan speed level, heating coil, heat exchanger, A and B alarm, the unit boosting on its own) and triggers (mode changed, heating coil changed, heat exchanger changed, A and…
