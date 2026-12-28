---
repo: "rumpeltux/viomi-rooting"
name: "viomi-rooting"
description: "Tool for rooting the Xiaomi STYJ02YM (viomi-v7) and Mijia STYTJ02YM (viomi-v8) vacuum robot"
readmeQualityOk: true
url: "https://github.com/rumpeltux/viomi-rooting"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 113
forks: 45
openIssues: 0
closedIssues: 45
watchers: 14
contributors: 5
recentReleases: 0
createdAt: "2020-04-05T11:50:17Z"
lastCommitAt: "2026-12-28T12:13:53Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 100
undervaluedScore: 28
maintainers: ["rumpeltux"]
openGraphImageUrl: "https://opengraph.githubassets.com/369e87442fc4ddde16183097c9bc6f5a6f4d7936d326c00247b0ca45613b42c6/rumpeltux/viomi-rooting"
---

# Viomi Rooting Tool

This tool aims to automate the rooting process described in
[Rooting the Xiaomi STYJ02YM (viomi-v7) Vacuum Robot](https://itooktheredpill.irgendwo.org/2020/rooting-xiaomi-vacuum-robot/).

It is known to work with the following models:

* Mijia STYJ02YM (viomi-v7)
* Mijia STYTJ02YM (viomi-v8) (experimental)

If adb is not working, there’s a fork in
[deniszagitov/viomi-rootin](https://github.com/deniszagitov/viomi-rooting/tree/uart-ramfs-root)
that documents a UART-based rooting mechanism.

## Prerequisites

* a linux (Mac, raspberry pi or OpenWRT router may also work) machine with
  `bash`, `ssh`, `wget`, `adb` and `sha256sum`
* the robot is already connected to your wifi (if you don't want to use the xiaomi app to do this,
  you can do this with [python-miio](https://github.com/rytilahti/python-miio)
* the linux machine needs to be on the same network as the robot
* a good micro-USB cable (with data support) plugged into the
  [robot’s micro-USB port](https://itooktheredpill.irgendwo.org/2020/rooting-xiaomi-vacuum-robot/).

### Linux setup

You may need to install these packages, e.g. for Ubuntu:

    apt install android-tools-adb wget coreutils
