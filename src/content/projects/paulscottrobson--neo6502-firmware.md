---
repo: "paulscottrobson/neo6502-firmware"
name: "neo6502-firmware"
description: "Firmware for a Neo6502 Retrocomputer"
readmeQualityOk: true
url: "https://github.com/paulscottrobson/neo6502-firmware"
homepage: "http://www.neo6502.com"
language: "C"
languages: ["C"]
languagePcts: [68]
stars: 93
forks: 35
openIssues: 9
closedIssues: 230
watchers: 17
contributors: 21
recentReleases: 0
createdAt: "2023-11-16T16:36:02Z"
lastCommitAt: "2026-11-30T14:14:09Z"
lastReleaseAt: "2024-01-21T16:24:20Z"
status: "thriving"
tags: ["hidden_gem", "community_hub"]
healthScore: 94
undervaluedScore: 51
maintainers: ["autismuk", "paulscottrobson", "jussi-mikkonen"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ff0455aa7ec229b0f0740d794148387fdb77696c4ab03ce7e9b900a0d516ea8/paulscottrobson/neo6502-firmware"
discussionCount: 33
---

# neo6502-firmware
Firmware and emulators for the Neo6502 retro-computer

## The home page

The main documentation is at:

- http://www.neo6502.com

## Releases

The release zips contain pre-built firmware, emulators for Windows and *nixes,
scripts, utilities, the API reference (`api-listing.md`), the kernel include file for
assembly programs (`neo6502.inc`), and examples/demos of BASIC, C, and assembly programs.

- https://github.com/paulscottrobson/neo6502-firmware/releases

## Compilation

### Sources

Note that to build the firmware, additional third-party sources are required.
If not supplied, these will be downloaded automatically at build-time.
These are not needed to build the emulators however.
The automatic downloads, and the 'git' dependency may be avoided by collecting these sources manually.

* pico-sdk:   https://github.com/raspberrypi/pico-sdk/releases
* tinyusb:    https://github.com/hathach/tinyusb/releases
* PicoDVI:    https://github.com/Wren6991/PicoDVI/archive/master.tar.gz
* pico-fatfs: https://github.com/carlk3/no-OS-FatFS-SD-SPI-RPi-Pico/releases

Then explode the tarballs and set the following variables in the environment:
