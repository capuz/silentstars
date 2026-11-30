---
repo: "aarons22/homebridge-bond"
name: "homebridge-bond"
description: "Homebridge plugin for Bond"
readmeQualityOk: true
url: "https://github.com/aarons22/homebridge-bond"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
stars: 72
forks: 39
openIssues: 12
closedIssues: 161
watchers: 13
contributors: 14
recentReleases: 0
createdAt: "2018-03-25T03:08:16Z"
lastCommitAt: "2026-11-30T19:29:57Z"
lastReleaseAt: "2019-10-18T00:47:58Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "community_hub", "fork_magnet"]
healthScore: 89
undervaluedScore: 52
maintainers: ["aarons22", "dependabot[bot]", "webbrain-one"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9856fd81abe08b00367f0a7ea34794d41ebd8d89e5e68ab85be6b9a75ca2681/aarons22/homebridge-bond"
discussionCount: 62
---

# homebridge-bond

Bond plug-in for [Homebridge](https://github.com/nfarina/homebridge) using the [Bond V2 API](http://docs-local.appbond.com).

## Features

This plugin currently supports the following devices and features:

- Multiple Bonds
- Supported Devices
  - Ceiling Fan
    - Light on/off
    - Up/Down light
    - Fan Speeds 1-8 (dynamic based on bond configuration)
    - Light Dimming
  - Blinds
    - Open / Close
  - Generic Device
    - On / Off (appears as switch in HomeKit)
  - Fireplace
    - Flame On / Off (appears as switch in HomeKit). Uses explicit `TurnOn`/`TurnOff` when the Bond has them, so HomeKit stays correct even if Bond's tracked state drifts.
    - Flame level (appears as a dimmable light when the Bond supports `SetFlame`)
    - Flame Up / Flame Down buttons (when the Bond has `IncreaseFlame`/`DecreaseFlame` but not `SetFlame`)

You can view the backlog of features [here](https://github.com/aarons22/homebridge-bond/). Feel free to add a feature request in the Issues tab!
