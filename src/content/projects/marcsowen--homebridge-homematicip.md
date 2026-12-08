---
repo: "marcsowen/homebridge-homematicip"
name: "homebridge-homematicip"
description: "Homematic IP plugin for homebridge"
readmeQualityOk: true
url: "https://github.com/marcsowen/homebridge-homematicip"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [67, 33]
stars: 87
forks: 25
openIssues: 18
closedIssues: 164
watchers: 8
contributors: 15
recentReleases: 0
createdAt: "2017-05-04T11:18:09Z"
lastCommitAt: "2026-12-08T18:00:16Z"
lastReleaseAt: "2021-03-13T19:15:04Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 91
undervaluedScore: 47
maintainers: ["marcsowen", "dependabot[bot]", "LukasRahn"]
openGraphImageUrl: "https://opengraph.githubassets.com/bebce2b36afeb968d586b4cce9fe0bb2ac71e26bf463038c63f8bcdc03439d0e/marcsowen/homebridge-homematicip"
---

# homebridge-homematicip

## Bring Homematic IP devices into Apple Home

This Homebridge plugin makes a wide range of Homematic IP devices available in HomeKit and the Apple Home app.
Supported devices include thermostats, switches, dimmers, shutters and blinds, locks, contact and motion sensors,
smoke and water detectors, weather sensors, buttons, and security systems.

The plugin discovers supported devices connected to one or more Homematic IP Access Points or Home Control Units,
creates native HomeKit accessories for them, and keeps their state synchronized continuously. Devices can be controlled
from Apple Home, included in scenes and automations, and used through Siri.

### Requirements

- Homebridge 2.2.x
- Node.js 24 or 26

Older Homebridge and Node.js releases are no longer supported by version 2.x of this plugin.
Existing `access_point` and `auth_token` configuration remains compatible when upgrading from version 1.x.

### Installation

If you do not yet have Homebridge, follow the
[official Homebridge installation documentation](https://github.com/homebridge/homebridge/wiki).

The recommended way to install this plugin is through the Homebridge UI:
