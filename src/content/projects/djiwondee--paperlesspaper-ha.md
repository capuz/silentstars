---
repo: "djiwondee/paperlesspaper-ha"
name: "paperlesspaper-ha"
description: "Home Assistant Integration for paperlesspaper eInk-Display"
readmeQualityOk: true
url: "https://github.com/djiwondee/paperlesspaper-ha"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["eink", "eink-devices", "epaper", "hacs", "hacs-integration", "home-assistant", "iot", "paperlesspaper"]
stars: 12
forks: 0
openIssues: 5
closedIssues: 11
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-30T11:05:27Z"
lastCommitAt: "2026-12-28T14:28:29Z"
lastReleaseAt: "2026-04-24T10:40:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 39
maintainers: ["djiwondee", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/21e120ae6da803333276baaed902901a4e1b23b6b720cf2b526aa82baf265e48/djiwondee/paperlesspaper-ha"
---

# paperlesspaper ePaper Display Integration for Home Assistant

Control your [paperlesspaper](https://paperlesspaper.de) ePaper displays directly from Home Assistant — including automations, scripts, and the full HA media library.

---

## Features

- **Automatic device discovery** — Devices in your paperlesspaper organization appear automatically in HA
- **Multi-device support** — Manage multiple ePaper displays from a single integration entry
- **Device sensors** — Monitor battery level, sync status, next wake-up time, sleep time, WiFi signal strength, and display orientation
- **Device event polling** — The integration polls the paperlesspaper event API on every coordinator cycle and fires native HA events when a device wakes up or changes state
- **Connectivity sensor** — Monitor whether your display is reachable
- **Update sensor** — Know when an update is pending
- **Reset/Reboot Button** — Force a soft init of your ePaper device
- **upload_image action** — Send any image from HA media sources to your ePaper display
- **upload_random_image action** — Configure a media library folder once and have the integration cycle through it automatically.
