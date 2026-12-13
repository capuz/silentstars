---
repo: "ukw100/STECCY"
name: "STECCY"
description: "ZX-Spectrum 128K and 48K emulator for STM32F407"
readmeQualityOk: true
url: "https://github.com/ukw100/STECCY"
language: "C"
languages: ["C"]
languagePcts: [93]
topics: ["zx-spectrum", "emulator", "stm32f407vet6", "zx-spectrum-emulator", "zx-keyboard", "tft-display", "stm32f4", "blackboard", "stm32f407"]
stars: 37
forks: 7
openIssues: 2
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2021-03-22T08:02:38Z"
lastCommitAt: "2026-12-13T19:19:05Z"
lastReleaseAt: "2021-04-25T20:20:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 67
undervaluedScore: 28
maintainers: ["ukw100"]
openGraphImageUrl: "https://opengraph.githubassets.com/570526efabb9756a0a5e42d27d48aaf16b15306093244c90792f215336e27a42/ukw100/STECCY"
---

# STECCY
## _ZX Spectrum Emulator 128K and 48K for STM32F407VET6_

**[Deutsche Version dieser Dokumentation](https://github.com/ukw100/STECCY/blob/HEAD/README-ger.md)**

## Features

- Emulation of all Z80 instructions - even the undocumented ones.
- Timing is similar to that of a Z80 CPU at 3.5MHz.
- Support of displays with SSD1963 or ILI9341 controllers
- Enlarged display of the ZX-Spectrum display incl. "border" on TFT with 800x480 pixels
- Different ZX-Spectrum ROMs possible
- Loading and saving of TAPE data via SD card
- Simulation of the Spectrum keyboard by a PS/2 or USB keyboard
- Support of an original ZX-Spectrum keyboard (matrix)
- Joystick emulation with Wii Nunchuk or Wii Gamepad or via PC keyboard
- Patching games by POK files (infinite lives etc.)
- Control of the two board LEDs via Z80-OUT commands (BASIC or assembler)
- Control of STM32-USART2 via ZX-Basic PRINT and INPUT commands
