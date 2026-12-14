---
repo: "one-retro/P8_MiSTer"
name: "P8_MiSTer"
description: "A MiSTer Core for PICO-8"
readmeQualityOk: true
url: "https://github.com/one-retro/P8_MiSTer"
language: "SystemVerilog"
languages: ["SystemVerilog", "Verilog"]
languagePcts: [39, 34]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-11-20T04:51:40Z"
lastCommitAt: "2026-12-12T21:28:28Z"
lastReleaseAt: "2026-12-07T20:31:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 51
maintainers: ["hansl"]
openGraphImageUrl: "https://opengraph.githubassets.com/67094b4eb824a54db5f372257225fff008fc0db321c0b2d5135223845bd58682/one-retro/P8_MiSTer"
---

# P8 for MiSTer

P8 is 1Retro's fantasy console core for
[MiSTer](https://github.com/MiSTer-devel/Wiki_MiSTer/wiki). It plays
PICO-8 carts: a soft RISC-V CPU at 100 MHz with a blitter and an audio unit runs carts that
its BIOS (`boot.rom`, distributed with each release as a binary) compiles
on the core.

PICO-8 is a fantasy console by [Lexaloffle Games](https://www.lexaloffle.com/pico-8.php);
see their site for PICO-8 itself, its manual and the carts on its BBS. 1Retro's
P8 is not affiliated with or endorsed by Lexaloffle Games. PICO-8 is a
trademark of Lexaloffle Games.

This repository is the FPGA core: the RTL, the MiSTer framework it is built
on, the Quartus project and a Verilator simulation.

## Install

Point the MiSTer Downloader at P8 once. Every `update_all` run from then
on installs and upgrades the core and the BIOS along with everything else on
the card. Over SSH, that is one line:

```sh
wget -O /media/fat/downloader_p8.ini \
  https://raw.githubusercontent.com/one-retro/P8_MiSTer/db/downloader_p8.ini
```
