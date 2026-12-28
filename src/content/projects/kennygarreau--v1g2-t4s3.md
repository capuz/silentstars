---
repo: "kennygarreau/v1g2-t4s3"
name: "v1g2-t4s3"
description: "V1 Gen2 Remote Display for the LilyGO T4 S3"
readmeQualityOk: true
url: "https://github.com/kennygarreau/v1g2-t4s3"
language: "C"
languages: ["C"]
languagePcts: [94]
stars: 19
forks: 8
openIssues: 0
closedIssues: 9
watchers: 6
contributors: 4
recentReleases: 2
createdAt: "2025-02-04T17:35:51Z"
lastCommitAt: "2026-12-28T14:37:59Z"
lastReleaseAt: "2026-12-04T23:56:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 71
maintainers: ["kennygarreau", "vortexopenclaw", "xxxxxxxxxxxxx"]
openGraphImageUrl: "https://opengraph.githubassets.com/f874ed772138f04b22def5392211f17a524227c36e204f893af621d2bffe8000/kennygarreau/v1g2-t4s3"
---

# ESP32 Remote Display for Valentine One (Gen 2)

This is a remote display for the Valentine One Gen 2 radar detector written in C++, inspired by SquirrelMaster on [rdforum](http://rdforum.org)

Connectivity is via Bluetooth Low Energy (BLE). A quick run-down of the radar-related features:
- Directional arrows (front/side/rear)
- Band display (in GHz)
- Signal strength per alert
- Alert table support (up to 4 alerts)
- Priority alert band and direction will blink when multiple alerts are present
- GPS support (including SilentRide and location-based lockout)
- Wireless charging
- Battery-powered
- OTA updates

The hardware is a [LilyGO T4 S3](https://lilygo.cc/products/t4-s3). It is an ESP32 microcontroller with WiFi, Bluetooth Low-Energy (BLE), 
and a 2.9" AMOLED display. A previous version of this project can be found in my repo for the T-Display S3.
