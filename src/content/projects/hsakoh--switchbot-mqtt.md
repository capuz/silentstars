---
repo: "hsakoh/switchbot-mqtt"
name: "switchbot-mqtt"
description: "SwitchBot MQTT Home Assistant add-on"
readmeQualityOk: true
url: "https://github.com/hsakoh/switchbot-mqtt"
language: "C#"
languages: ["C#", "HTML"]
languagePcts: [74, 23]
topics: ["home-assistant", "switchbot", "mqtt-discovery", "home-assistant-addons"]
stars: 134
forks: 9
openIssues: 5
closedIssues: 87
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2023-08-07T12:11:06Z"
lastCommitAt: "2026-12-29T11:27:09Z"
lastReleaseAt: "2024-02-07T14:47:58Z"
status: "thriving"
tags: ["solo_builder", "community_hub"]
healthScore: 84
undervaluedScore: 32
maintainers: ["hsakoh"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1c61c5dda82fdada353b549a83c8bff75c3a02639a6b6bdff467a15f2fb270f/hsakoh/switchbot-mqtt"
discussionCount: 27
---

# SwitchBot MQTT Home Assistant App/Add-on

This project is a Home Assistant app that allows you to control various SwitchBot products through the API.

The app can also receive Webhooks to obtain the device's status.
Via an MQTT broker, it will be detected as an MQTT integration in Home Assistant.

You can perform manual scene executions that were configured in the SwitchBot app, as well as control virtual infrared remote devices.

**Important: Please note that this app does not support operations on SwitchBot devices via Bluetooth.**

**New custom integration for Pan/Tilt Cam Plus [here](https://github.com/hsakoh/ha-switchbot-kvs-camera).**

## Current Support Status

### Physical Devices

We have implemented all devices according to the published API specifications, but testing has been conducted only on a subset.
