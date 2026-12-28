---
repo: "z3r0n3br4instorm/ztXMB"
name: "ztXMB"
description: "The PS3 XMB as a Linux session"
readmeQualityOk: true
url: "https://github.com/z3r0n3br4instorm/ztXMB"
language: "C"
languages: ["C", "GLSL", "Python"]
languagePcts: [36, 24, 21]
stars: 30
forks: 2
openIssues: 3
closedIssues: 1
watchers: 4
contributors: 4
recentReleases: 1
createdAt: "2026-12-25T06:25:06Z"
lastCommitAt: "2026-12-28T07:54:55Z"
lastReleaseAt: "2026-12-25T12:40:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 33
maintainers: ["z3r0n3br4instorm", "slastrina", "k20avalerie-dot"]
openGraphImageUrl: "https://opengraph.githubassets.com/d97069ddf3d0f6650cc1cdfa8a699546e37e16e9a6ffa46a3b8f73ed8ea596a1/z3r0n3br4instorm/ztXMB"
---

# ztXMB

The PS3's XMB as a Linux desktop session: the menu, wave, sounds and start-up,
on its own Wayland compositor (wlroots, C). Runs on Arch Linux.

- PS3, PS2, PS1, GameCube and Wii games (RPCS3, PCSX2, DuckStation, Dolphin)
- Windows games through Proton, without Steam, and Linux games
- Finds games on USB drives, settings for each game, a Store with your own sources
- Wi-Fi, Bluetooth, sound, brightness and controllers from the Settings column
- Keyboard as a controller, for racing games

## Install
On Arch, Ubuntu 24.04, Debian 13, Fedora 43 and newer:

    curl -fsSL https://raw.githubusercontent.com/z3r0n3br4instorm/ztXMB/main/install.sh | bash

It builds ztXMB and adds "XMB" to the login screen, next to the desktop you have.
`--no-games` leaves out Proton and the emulators, `--uninstall` removes it:

    curl -fsSL https://raw.githubusercontent.com/z3r0n3br4instorm/ztXMB/main/install.sh | bash -s -- --uninstall

Or start the ISO from the releases on a USB drive, to try it or to install it as
the whole system.

## Build
    meson setup build && meson compile -C build

or as an Arch package with `install/PKGBUILD`. The ISO is made by `iso/build.sh`.
