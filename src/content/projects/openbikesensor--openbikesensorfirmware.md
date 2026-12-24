---
repo: "openbikesensor/OpenBikeSensorFirmware"
name: "OpenBikeSensorFirmware"
description: "Overtaking distance measurements for cyclists"
readmeQualityOk: true
url: "https://github.com/openbikesensor/OpenBikeSensorFirmware"
homepage: "https://www.openbikesensor.org/"
language: "C++"
languages: ["C++"]
languagePcts: [61]
topics: ["firmware", "esp32", "arduino"]
stars: 123
forks: 30
openIssues: 45
closedIssues: 196
watchers: 16
contributors: 25
recentReleases: 0
createdAt: "2020-04-30T12:58:48Z"
lastCommitAt: "2026-12-24T12:32:47Z"
lastReleaseAt: "2020-10-23T19:05:27Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 74
undervaluedScore: 44
maintainers: ["amandel", "dependabot[bot]", "gluap"]
openGraphImageUrl: "https://opengraph.githubassets.com/31dc37b7f0e3332b390e26bc11c2468e0b069c990364211d3df18d2657dd6947/openbikesensor/OpenBikeSensorFirmware"
discussionCount: 10
---

# Firmware for OpenBikeSensor Classic and OpenBikeSensor Pro

Platform for measuring and collecting data on a bicycle.
Currently, we measure the distance with either HC-SR04 or JSN-SR04T 
ultrasonic sensors connected to an ESP32.

## Description

This is the firmware used for the [OpenBikeSensor Classic](https://www.openbikesensor.org/docs/classic/), our old and trusty yet complex-to-assemble workhorse
as well as the [OpenBikeSensor Pro](https://www.openbikesensor.org/device/) (of which thus far only a few prototypes exist).

Starting with version v0.3 the firmware also exposes the measured data via 
[BLE bluetooth](https://github.com/openbikesensor/OpenBikeSensorFirmware/blob/master/docs/software/firmware/bluetooth_services.md).
You can use this to feed data to the
[SimRa](https://www.tu.berlin/mcc/forschung/projekte) App or
any other app collecting heart-rate BLE data.
