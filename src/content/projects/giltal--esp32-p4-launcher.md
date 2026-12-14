---
repo: "giltal/ESP32_P4_Launcher"
name: "ESP32_P4_Launcher"
description: "ESP32-P4 launcher that loads relocatable PAPP v2 apps from SD into PSRAM and runs them behind versioned interfaces (display, audio, input, threads)"
readmeQualityOk: true
url: "https://github.com/giltal/ESP32_P4_Launcher"
language: "C"
languages: ["C"]
languagePcts: [80]
stars: 57
forks: 18
openIssues: 2
closedIssues: 13
watchers: 4
contributors: 7
recentReleases: 10
createdAt: "2026-10-29T19:53:46Z"
lastCommitAt: "2026-12-14T09:40:59Z"
lastReleaseAt: "2026-11-07T19:17:29Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 42
maintainers: ["giltal", "NonaSuomy", "OleMurpho"]
openGraphImageUrl: "https://opengraph.githubassets.com/fab18e17720de4b12814d69a3624c96199464b0d8a6cb50d666bf625cc7eef3e/giltal/ESP32_P4_Launcher"
---

# ESP32-P4 Launcher [](https://discord.gg/nf5tPjMbUY)

**Run applications from an SD card on an ESP32-P4, the way a PC runs a program from a disk.**

The launcher is a permanent firmware that stays in flash. Applications are `.papp` files on the SD card.
Pick one and it is loaded into PSRAM, relocated, linked to the launcher's services and started.
There's no reflashing, no reboot and no flash wear. When it exits, every resource it used is reclaimed.

22 applications run this way today, including NES through Game Boy Advance and Neo Geo emulators, Doom, Quake,
Duke Nukem 3D and OpenTyrian, plus Clock and Files.

The same launcher runs on more than one board, and the same `.papp` files and SD card work on all of them:
today the Guition ESP32-P4 4.3" (800×480), the Guition JC1060P470C 7" (1024×600) and the
M5Stack Tab5 (1280×720).

**Try it without installing anything:** flash your board from the browser with Espressif's ESP Tool page,
copy the `SDcard` folder to a card and get the apps from the Store, see [Getting started](#getting-started).
