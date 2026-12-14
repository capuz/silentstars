---
repo: "chwdt/vanmoof-tools"
name: "vanmoof-tools"
description: "Tools to support VanMoof S3/X3 reverse engineering efforts"
readmeQualityOk: true
url: "https://github.com/chwdt/vanmoof-tools"
language: "C"
languages: ["C"]
languagePcts: [94]
topics: ["reverse-engineering"]
stars: 58
forks: 6
openIssues: 0
closedIssues: 4
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2025-04-14T06:51:36Z"
lastCommitAt: "2026-12-14T09:40:27Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 81
undervaluedScore: 38
maintainers: ["Knight1"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff1447474e60773ed177a468cc9e4369a141c8fda41da8be59d46e9f9c81b2bd/chwdt/vanmoof-tools"
---

# vanmoof-tools

Tools to support VanMoof S3/X3 reverse engineering efforts

## Known firmware images:

- mainware.bin (MCU: ST STM32F413VGT6)
- bleware.bin (MCU: TI CC2642R1F)
- motorware.bin (MCU: TI TMS320F28054F)
- shifterware.bin (MCU: MindMotion MM32F031F6U6)
- batteryware.bin (MCU: ST STM32L072CZT6)
- bmsboot.bin (MCU: see batteryware.bin)
- muco-boot.bin (MCU: see mainware.bin)
- bleboot.bin (MCU: see bleware.bin)
- shifterboot.bin (MCU: see shifterware.bin)

## Some observations about firmware images:

Most components of the bike contain a split boot loader and firmware image, the Bluetooth firmware might differ from this scheme.

The boot loader starts with the typical ARM vector table and is 20Kb (0x5000 bytes) long.
The last 8 bytes of the boot loader binary contain:
- 4 bytes version encoded as ASCII characters
- 4 bytes CRC32.

The CRC is calculated using the STM32 CRC algorithm over the whole boot loader data without the last 4 bytes

The firmware image starts with a magic 0xaa55aa55, followed by these header items:
- 4 bytes version info
- 4 bytes CRC32
- 4 bytes length
- 12 bytes date in ASCII
- 12 bytes time in ASCII

All 4 byte values are encoded little endian
