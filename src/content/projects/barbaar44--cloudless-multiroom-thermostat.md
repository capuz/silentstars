---
repo: "BarBaar44/Cloudless-Multiroom-Thermostat"
name: "Cloudless-Multiroom-Thermostat"
description: "Multi Room thermostat without cloud requirements for Home Assistant"
readmeQualityOk: true
url: "https://github.com/BarBaar44/Cloudless-Multiroom-Thermostat"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [58, 41]
topics: ["dbe", "esphome", "home-assistant", "thermostat", "hacs", "hacs-integration", "heating", "multiroom", "opentherm"]
stars: 5
forks: 1
openIssues: 50
closedIssues: 136
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-01-09T14:21:40Z"
lastCommitAt: "2026-12-28T07:54:58Z"
lastReleaseAt: "2026-11-07T14:46:59Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 94
undervaluedScore: 81
maintainers: ["claude", "BarBaar44"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1131131534/48e8da89-fa14-4175-9dbb-53a1ffdff462"
---

# Cloudless Multiroom Thermostat

A Home Assistant integration for multi-room central heating without a cloud. Any number of rooms, each with its own temperature sensor and radiator valves, share one heat source: the room that needs heat most drives the boiler, and every other room heats along through its own valves. Everything is set up from the UI and runs locally.

Other integrations put a smart controller on the boiler. This one puts a [virtual thermostat in every room](https://github.com/BarBaar44/Cloudless-Multiroom-Thermostat/blob/HEAD/docs/how-it-works.md) and lets the boiler serve them. The one requirement is an OpenTherm controller you run yourself, such as a DIYLess or a generic OpenTherm module with an ESP32: a few euros, two wires to the boiler, and ESPHome. In return each room gets its own control, the integration learns from how your house actually heats instead of a calibration run, and it is built for houses that heat several rooms independently.
