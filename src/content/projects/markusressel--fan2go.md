---
repo: "markusressel/fan2go"
name: "fan2go"
description: "A simple daemon providing dynamic fan speed control based on temperature sensors."
readmeQualityOk: true
url: "https://github.com/markusressel/fan2go"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["fan", "pwm", "fan-speed", "rpm", "daemon", "fancontrol", "temperature", "golang", "hacktoberfest"]
stars: 378
forks: 38
openIssues: 5
closedIssues: 153
watchers: 4
contributors: 20
recentReleases: 0
createdAt: "2021-01-17T09:19:22Z"
lastCommitAt: "2026-12-05T19:40:11Z"
lastReleaseAt: "2021-01-26T15:27:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 37
maintainers: ["markusressel"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2129acafff62ab171c9ccb5bf07cf5502d0ad15865b599440ba7fd00184a765/markusressel/fan2go"
fundingLinks: ["GITHUB:https://github.com/markusressel"]
---

fan2go

# Features

* [x] Intuitive YAML based configuration
* [x] Massive range of supported devices
    * [x] lm-sensors (hwmon) based sensors and fans
    * [x] Fans and temperature sensor on NVIDIA GPUs ([nvml](https://developer.nvidia.com/management-library-nvml))
    * [x] File based fan/sensor for control/measurement of custom devices
    * [x] Command based fan/sensor
* [x] Per fan user-defined speed curves
* [x] Fully customizable and composable curve definitions
* [x] Works after resume from suspend
* [x] **Stable** device paths after reboot
* [x] Automatic analysis of fan properties, like:
    * [x] RPM curve
    * [x] minimum and maximum PWM
* [x] Error notifications
* [x] Prometheus exporter
* [x] (optional) REST Api

# UI

fan2go is first and foremost a daemon that runs in the background. However, it also provides
a small set of CLI commands (see [CLI Commands](#cli-commands)) as well as an optional local HTTP API to allow
external programs to interact with it. This API can be used to create UI clients or other tools.

## UI Clients

[fan2go-tui](https://github.com/markusressel/fan2go-tui) - (Official) Terminal UI for fan2go.
