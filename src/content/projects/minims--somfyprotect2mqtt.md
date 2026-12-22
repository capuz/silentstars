---
repo: "Minims/SomfyProtect2MQTT"
name: "SomfyProtect2MQTT"
description: "Somfy Protect to MQTT"
readmeQualityOk: true
url: "https://github.com/Minims/SomfyProtect2MQTT"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 102
forks: 16
openIssues: 7
closedIssues: 182
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2021-03-28T09:09:12Z"
lastCommitAt: "2026-12-22T12:58:33Z"
lastReleaseAt: "2022-05-17T19:28:52Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 97
undervaluedScore: 47
maintainers: ["Minims", "renovate-bot", "Fulv1"]
openGraphImageUrl: "https://opengraph.githubassets.com/5219b90c78d9f0585099896447a17df6b4d372e596d35492839bb018c75749e9/Minims/SomfyProtect2MQTT"
fundingLinks: ["KO_FI:https://ko-fi.com/minims", "BUY_ME_A_COFFEE:https://buymeacoffee.com/minims", "CUSTOM:https://www.buymeacoffee.com/minims"]
---

# SomfyProtect2MQTT

Somfy Protect to MQTT

Supported:

- Somfy Home Alarm
- Somfy Home Alarm Advanced
- Somfy One
- Somfy One+

## What is Working

- Retrieve some status of the alarm and its devices.
- Set security level: armed, disarmed, partial (HA aliases `armed_away` and `armed_night` are also supported on MQTT command payloads).
- Keep `triggered` during periodic refreshes while an alarm is in progress on an armed site.
- HA MQTT Discovery.
- Stop the Alarm
- Trigger the Alarm
- Send an SOS using Somfy's silent panic mode.
- Update Device Settings
- Send Action to device (Open/Close Camera Shutter, Light On/Off connected to OutDoor Camera)
- Get latest Camera snapshot
- Retrieve Smoke Detector status
- Get The temperature from PIR / Siren
- Configure Sensors
- Video Streaming <alpha>

After an `alarm.trespass` or `alarm.panic` event, refreshes preserve `triggered` while the site is armed or partially armed.
An `alarm.end` event or a disarmed state clears it. If Somfy provides a valid `end_at`, the first state update at or after
that time also clears it. This tracking is kept in memory and is lost when the bridge restarts.
