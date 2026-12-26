---
repo: "Bie-is-EE/MG996PRO"
name: "MG996PRO"
description: "Convert an MG996R into an ultra-low-cost TTL bus servo with a DYNAMIXEL Protocol 2.0-compatible interface."
originalDescription: "Convert an MG996R into an ultra-low-cost TTL bus servo with a DYNAMIXEL Protocol 2.0-compatible interface."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Bie-is-EE/MG996PRO"
language: "C"
languages: ["C", "Python"]
languagePcts: [55, 32]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-19T11:32:20Z"
lastCommitAt: "2026-12-26T11:38:40Z"
lastReleaseAt: "2026-12-19T15:15:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["Bie-is-EE"]
openGraphImageUrl: "https://opengraph.githubassets.com/28b13919ec62e4035685983f6e4b6783eb9bbf96dbc804fa5b4f16b9443f289c/Bie-is-EE/MG996PRO"
---

# MG996PRO

MG996PRO is an ultra-low-cost Dynamixel protocol TTL bus servo project modified from the MG996R.

- MCU: CH32V203F8U6 (RISC-V RV32IMAC, 64 KB Flash / 20 KB SRAM, currently running firmware at 144 MHz HSI)
- Motor driver: AT8236, 20 kHz center-aligned PWM
- Sensing: MT6701 magnetic encoder, INA181 + 25 mΩ low-side current sensing, NTC temperature, bus voltage
- Bus: USART1 half-duplex TTL (PA9 + PB11 direction control), up to 4 Mbps
- Toolchain: xPack riscv-none-elf-gcc 12.2.0-1 + WCH official SDK

> Current hardware version: **V1.0** (2026-12-17, see [`hardware/V1.0/README.md`](https://github.com/Bie-is-EE/MG996PRO/blob/HEAD/hardware/V1.0/README.md)).
> Firmware provides a debug build (telemetry/tuning) and a release build (Dynamixel 2.0 slave).
> The control table, protocol, and hardware test instructions are in [docs/](https://github.com/Bie-is-EE/MG996PRO/blob/HEAD/docs/) and [tests/](https://github.com/Bie-is-EE/MG996PRO/blob/HEAD/tests/).

---

## Intro Video

[28 yuan! Handmade cheap bus motor: MG996Pro](https://www.bilibili.com/video/BV16MC6z3E95/)
