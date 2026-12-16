---
repo: "bouffalolab/bouffalo-at"
name: "bouffalo-at"
description: "AT application on Bouffalo series chips BL602/BL616/BL616CL/BL618DG"
readmeQualityOk: true
url: "https://github.com/bouffalolab/bouffalo-at"
language: "C"
languages: ["C"]
languagePcts: [99]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-13T09:44:23Z"
lastCommitAt: "2026-12-16T01:55:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 57
undervaluedScore: 11
maintainers: ["Crash-ltsc"]
openGraphImageUrl: "https://opengraph.githubassets.com/81fb33badc44bc692ce0e25421ffc5331808f7fe3820c0032125b3a183ef3604/bouffalolab/bouffalo-at"
---

# AT Module

Bouffalo Lab's AT module provides an AT command interface for adding wireless
connectivity to a host device. This repository contains the AT component and
UART, SPI, and USB Wi-Fi examples.

## Introduction

AT commands cover Wi-Fi, TCP/IP, TLS, HTTP, MQTT, Bluetooth LE, OTA, and
low-power functions. Available commands depend on the chip and firmware
configuration.

## Supported Chips and Interfaces

The following example combinations are verified by CI builds:

| Chip | UART | SPI | USB |
| --- | --- | --- | --- |
| BL602 | Verified | — | — |
| BL616 | Verified | Verified | Verified |
| BL616CL | Verified | — | Verified |

A dash indicates a combination without CI build coverage.

## Get Started

Install the build tools and RISC-V toolchain required by Bouffalo SDK, then
build the default BL616 UART example from this repository's root:

```bash
make CHIP=bl616 BOARD=bl616dk
```

The build automatically selects the SDK version in `BOUFFALO_SDK_VERSION`.
See the example guides below for wiring, configuration, and flashing.
