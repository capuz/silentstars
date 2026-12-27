---
repo: "ioBroker/ioBroker.zigbee"
name: "ioBroker.zigbee"
description: "Zigbee communcation with Hue, Xiaomi, Lighttify... via TI CC2xxx USB stick"
readmeQualityOk: true
url: "https://github.com/ioBroker/ioBroker.zigbee"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [87]
topics: ["zigbee", "iobroker", "smarthome", "cc26x2r1", "cc2652p2"]
stars: 328
forks: 198
openIssues: 14
closedIssues: 2114
watchers: 20
contributors: 106
recentReleases: 0
createdAt: "2018-06-12T20:14:12Z"
lastCommitAt: "2026-12-27T18:26:39Z"
lastReleaseAt: "2025-09-26T10:36:39Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "funded", "fork_magnet"]
healthScore: 99
undervaluedScore: 42
maintainers: ["asgothian", "Schimi1983", "krobipd"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6966b1016397ddbeecd8521a16b3fb5fc262689b9346499e380a1e07be7cac0/ioBroker/ioBroker.zigbee"
fundingLinks: ["CUSTOM:https://paypal.me/ArthurRupp"]
---

# ioBroker.zigbee

## ioBroker adapter for Zigbee devices via Zigbee coordinator hardware.

Using specialized Zigbee-coordinator hardware, the adapter creates and manages a Zigbee Network which can control and connect a large number of Zigbee Devices. The list of compatible devices inlcudes > 4000 devices from > 450 different vendors. The number of devices in the network depends on the available coordinator hardware. Common coordinator hardware are USB sticks with Texas Instruments CC26xx, Silicon Labs EZSP or ZIGate chipsetz. Some branded USB devices (Sonoff ZB-Dongle, Dresden Electronic Conbee) can also be used. There are also network-based hubs from various manufacturers.

By working directly with the coordinator, the driver allows you to manage devices without additional application / gateways / bridge from device manufacturers (Xiaomi / TRADFRI / Hue / Tuya). More information about the  Zigbee-network can be read [here (in English)](https://www.zigbee2mqtt.io/information/zigbee_network.html).
