---
repo: "henols/firestarter_fw"
name: "firestarter_fw"
description: "AVR firmware for the Firestarter EPROM programmer"
readmeQualityOk: true
url: "https://github.com/henols/firestarter_fw"
language: "C++"
languages: ["C++"]
languagePcts: [81]
stars: 29
forks: 11
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2024-06-04T11:39:30Z"
lastCommitAt: "2026-12-22T12:48:51Z"
lastReleaseAt: "2024-07-05T12:10:38Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["henols", "mastra-factory-aceone[bot]", "AndersBNielsen"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cc9d66c08c3520adc7fe1c61983e5daf3455cb53289e93dac4dec1af996f7da/henols/firestarter_fw"
---

# Firestarter Firmware

This repository holds the firmware of the Firestarter EPROM programmer. It runs on the Arduino
with the RURP shield. The `firestarter` command-line tool installs it on your board.

- **Start here:** the [Firestarter project page](https://github.com/henols/firestarter#readme).
- **Install and use it:** the [Firestarter wiki](https://github.com/henols/firestarter/wiki).

## Technical documents

- [DEVELOPMENT.md](https://github.com/henols/firestarter_fw/blob/HEAD/DEVELOPMENT.md): the boards, and how to build, test and flash the firmware.
- [PROTOCOLS.md](https://github.com/henols/firestarter_fw/blob/HEAD/PROTOCOLS.md): how the firmware writes, erases and identifies each chip family.
- [PINOUTS.md](https://github.com/henols/firestarter_fw/blob/HEAD/PINOUTS.md): how the Arduino pins connect to the shield, and the control-register
  bits.
- [platform/py32f071/README.md](https://github.com/henols/firestarter_fw/blob/HEAD/platform/py32f071/README.md): the PY32F071 port for the
  MicroPetal Uno.
