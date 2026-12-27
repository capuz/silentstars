---
repo: "hcristosm/ak820-linux"
name: "ak820-linux"
description: "Linux control for the AJAZZ AK820 Pro keyboard: RGB effects, per-key colors, screen GIF upload and clock sync (unofficial)"
readmeQualityOk: true
url: "https://github.com/hcristosm/ak820-linux"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ajazz", "hid", "keyboard", "linux", "reverse-engineering", "rgb"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-15T00:25:01Z"
lastCommitAt: "2026-12-27T18:26:06Z"
lastReleaseAt: "2026-12-27T18:27:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 61
maintainers: ["hcristosm", "anoguermu", "arthur4002"]
openGraphImageUrl: "https://opengraph.githubassets.com/23a0987728126faf24888c5556f68d769f15ce63ad94b908e5b55e83a4201547/hcristosm/ak820-linux"
---

# ak820-linux

**RGB lighting, screen GIFs and music mode for the AJAZZ AK820 Pro keyboard, on Linux.**<br>
No Windows, no vendor software: one download that runs on any modern distro.

## Quick start

```sh
curl -LO https://github.com/hcristosm/ak820-linux/releases/latest/download/ak820-x86_64.AppImage
chmod +x ak820-x86_64.AppImage
./ak820-x86_64.AppImage
```

The AppImage includes Python and Qt. The first time, it asks for your password
once so your user can open the keyboard (it installs a udev rule). Connect the keyboard with the USB cable, or
through its [2.4 GHz dongle](#24-ghz-dongle) for effects and the clock. Bluetooth is not supported.

Runs on any x86_64 Linux distro with glibc 2.35 or newer, which is nearly every one released since 2022. Want it in
your app menu? [Gear Lever](https://flathub.org/apps/it.mijorus.gearlever) or
[AppImageLauncher](https://github.com/TheAssassin/AppImageLauncher) add it for you.
