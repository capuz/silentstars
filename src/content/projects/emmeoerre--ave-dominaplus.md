---
repo: "emmeoerre/ave_dominaplus"
name: "ave_dominaplus"
description: "Home assistant integration to control AVE Dominaplus systems. Completely local, completely push."
readmeQualityOk: true
url: "https://github.com/emmeoerre/ave_dominaplus"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["domotics", "hacs", "hacs-integration", "home-assistant", "home-assistant-integration", "websocket", "avebus"]
stars: 10
forks: 4
openIssues: 4
closedIssues: 7
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-05-09T06:59:47Z"
lastCommitAt: "2026-12-25T10:57:33Z"
lastReleaseAt: "2026-04-17T11:53:17Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 81
undervaluedScore: 49
maintainers: ["emmeoerre", "frenck"]
openGraphImageUrl: "https://opengraph.githubassets.com/88230d29b13b68a885635d64dce03121808f66e4ed905ae76a8abdb05da559fd/emmeoerre/ave_dominaplus"
---

# AVE Dominaplus for Home Assistant

Control lights, managed plugs, shutters and thermostats, run scenarios and
monitor motion through your AVE webserver. The integration runs locally and
uses WebSocket updates. You can use it without an AVE Cloud account.

[Installation](#installation) · [Supported devices](#supported-devices) ·
[Power and energy](#power-and-energy) · [Troubleshooting](#troubleshooting) ·
[Example automations](#example-automations)

## Installation

### Before you start

- [HACS metadata](https://github.com/emmeoerre/ave_dominaplus/blob/HEAD/hacs.json) specifies Home Assistant 2025.2.4 or later
  and HACS 2.0.5 or later for HACS installation.
- Home Assistant must be able to reach the AVE webserver over local HTTP
  and WebSocket (`ws://<host>:14001`). The integration uses `/bridge.php`,
  `/revealcode.php` and `/systeminfo.php` for setup and device information.
- Testing has used webservers with **autologin** enabled. The integration
  does not implement a browser login flow.
- Motion sensors and alarm areas require compatible alarm units connected to
  the AVE webserver.
