---
repo: "iobroker-community-adapters/ioBroker.ble"
name: "ioBroker.ble"
description: "Monitor Bluetooth Low Energy beacons"
readmeQualityOk: true
url: "https://github.com/iobroker-community-adapters/ioBroker.ble"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 37]
topics: ["iobroker", "ble", "bluetooth", "beacon"]
stars: 46
forks: 18
openIssues: 13
closedIssues: 186
watchers: 4
contributors: 16
recentReleases: 0
createdAt: "2017-09-05T12:25:24Z"
lastCommitAt: "2026-12-22T10:35:43Z"
lastReleaseAt: "2023-12-11T21:57:21Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 57
maintainers: ["claude", "SimonFischer04", "GermanBluefox"]
openGraphImageUrl: "https://opengraph.githubassets.com/ebc45c0959ea8c53f26d5312523434fcd7b2d3b8f4bda07b46738b917ff7ae8c/iobroker-community-adapters/ioBroker.ble"
---

# ioBroker.ble

Monitor Bluetooth Low Energy (BLE) beacons and record their information. 
Currently, only recording *advertised* service data is supported. You can monitor which services are advertised by using the nRF Connect app (service data UUIDs).
Connecting and reading/writing service chararcteristics will be supported in a future version.

## Installation
 

This adapter needs additional libraries to compile. See https://github.com/sandeepmistry/noble#prerequisites for detailed instructions.
On Raspberry Pi and similar, this should do it: `sudo apt-get install bluetooth bluez libbluetooth-dev libudev-dev libcap2-bin`

If the adapter starts but won't connect to your bluetooth hardware, please check the `info.driverState` state in ioBroker. If it is `unauthorized`, you need to give `node` additional permissions. For Linux, this is as simple as
```bash
sudo setcap cap_net_raw+eip $(eval readlink -f `which node`)
```
which requires `libcap2-bin` to be installed.
