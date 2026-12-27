---
repo: "dmsc/mini65-sim"
name: "mini65-sim"
description: "Small 6502 simulator with Atari 8-bit bios."
readmeQualityOk: true
url: "https://github.com/dmsc/mini65-sim"
language: "C"
languages: ["C", "Assembly"]
languagePcts: [72, 27]
topics: ["6502", "simulator", "emulator", "console"]
stars: 9
forks: 1
openIssues: 2
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2018-12-30T20:17:11Z"
lastCommitAt: "2026-12-17T03:25:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 62
undervaluedScore: 47
maintainers: ["dmsc"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bf4b08c97c7330b5f58864baac4c7b2c8333eda48a1f1fd9d2fb41f8bc29b19/dmsc/mini65-sim"
---

Mini65 - Small 6502 simulator with Atari 8bit bios
==================================================

This is a small 6502 simulator intended to debug command line (console only)
Atari 8-bit programs.

It simulates a subset of the Atari BIOS and includes the Floating Point
package from the Altirra emulator for maximum compatibility.

Currently, the emulated calls are:
- CIO `E:` full Atari editor emulation: 40x24 screen, logical lines,
  wrapping, cursor/margins, tab stops, insert/delete, scrolling and screen
  readback.  A streaming mode is also available with `-o noeditor`.
- DOS `D:` device, implements file reading and writing to the host
  file-system.
- CIO `K:` device, implements character input from the console.
- RTCLOK is emulated using real time.
- A standard memory map with usable RAM up to 0xBFFF is provided.
- SIO disk device, including booting from an ATR disk image.
- Atari cartridge images in CART format (types 1, 2, 12, 13 and 15),
  including cartridge INIT/boot vectors and `$D500-$D5FF` bank switching.

The only hardware registers emulated are POKEY `RANDOM`, GTIA `CONSOL`
and PIA `PORTB` memory banking.
