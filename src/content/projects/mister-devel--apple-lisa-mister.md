---
repo: "MiSTer-devel/Apple-Lisa_MiSTer"
name: "Apple-Lisa_MiSTer"
description: "Port of AlexTheCat123's FPGA Lisa recreation to MiSTer"
readmeQualityOk: true
url: "https://github.com/MiSTer-devel/Apple-Lisa_MiSTer"
language: "Verilog"
languages: ["Verilog", "SystemVerilog"]
languagePcts: [56, 31]
stars: 8
forks: 2
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 36
recentReleases: 0
createdAt: "2026-07-13T01:00:28Z"
lastCommitAt: "2026-12-15T23:36:45Z"
status: "thriving"
tags: []
healthScore: 66
undervaluedScore: 31
maintainers: ["meauxdal", "alanswx"]
openGraphImageUrl: "https://opengraph.githubassets.com/b04ee17fb3edde946ff06b693c27f45909d7621f1103ba8e6978dad4c5103d14/MiSTer-devel/Apple-Lisa_MiSTer"
---

# Apple Lisa for MiSTer

A hardware-accurate **Apple Lisa** (Lisa 1 / Lisa 2/5) core for the
[MiSTer FPGA](https://github.com/MiSTer-devel/Main_MiSTer/wiki) platform
(DE10‑Nano / Cyclone V).

This is a port of **[alexthecat123's LisaFPGA](https://github.com/alexthecat123/LisaFPGA)**
— an incredible chip‑for‑chip Lisa recreation originally built for a custom
Xilinx Artix‑7 board — to the MiSTer framework. **All of the credit for the Lisa
core itself goes to Alex**; this repository adapts that work to run on MiSTer
hardware (Quartus / Cyclone V, MiSTer video/audio/HPS I/O, and SDRAM). For the
original standalone board and its detailed documentation, see
[alexthecat123's LisaFPGA repo](https://github.com/alexthecat123/LisaFPGA).

The core simulates the real Lisa hardware: the Motorola 68000 (fx68k), the
6504 + COP421 I/O and keyboard microcontrollers, the 6522 VIAs, the Z8530 SCC,
the AM9512 FPU, the MMU, and the video state machine.

---

## Quick start

Testing a new core? See the [hardware checklist and guest installation steps](https://github.com/MiSTer-devel/Apple-Lisa_MiSTer/blob/HEAD/TESTING.md)
for Office System, Pascal Workshop, XENIX and UniPlus+.
