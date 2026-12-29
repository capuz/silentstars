---
repo: "BenAhrdt/home-assistant-lorawan"
name: "home-assistant-lorawan"
description: "LoRaWAN Integration for Home Assistant"
readmeQualityOk: true
url: "https://github.com/BenAhrdt/home-assistant-lorawan"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [67, 33]
topics: ["home-assistant", "lorawan"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-10T06:35:39Z"
lastCommitAt: "2026-12-29T10:25:16Z"
lastReleaseAt: "2026-07-12T17:37:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 50
maintainers: ["BenAhrdt", "J-Paul0815"]
openGraphImageUrl: "https://opengraph.githubassets.com/2321f778c238afa99092a9fe7fc3b968c6fd1f8fa2a3317f3dccc27c98063da4/BenAhrdt/home-assistant-lorawan"
---

# LoRaWAN for Home Assistant

Home Assistant custom integration for receiving decoded LoRaWAN uplinks from MQTT.

This is the bridge-free Home Assistant port start for the LoRaWAN part of
`ioBroker.lorawan`. It listens to MQTT messages from The Things Stack / TTN or
ChirpStack, creates Home Assistant devices from incoming DevEUIs, and creates
entities from decoded payload values.

## Current Version

Version **0.1.64** (2026-12-24).

- Config flow in Home Assistant UI.
- Uses the existing Home Assistant MQTT integration.
- Supports decoded uplinks from:
  - The Things Stack / TTN
  - ChirpStack
- Creates Home Assistant devices automatically from incoming messages.
- Keeps devices with the same DevEUI separate for every configured TTN or
  ChirpStack connection by using the Home Assistant config entry together with
  the DevEUI as the device identifier.
- Requires a unique connection name when creating or renaming an integration
  entry. Name comparisons ignore surrounding whitespace and letter case.
- Creates sensor entities for numeric, text, and raw payload values.
