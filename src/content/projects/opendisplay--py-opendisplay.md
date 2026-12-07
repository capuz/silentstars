---
repo: "OpenDisplay/py-opendisplay"
name: "py-opendisplay"
description: "Python module for interfacing with OpenDisplay firmware over BLE"
readmeQualityOk: true
url: "https://github.com/OpenDisplay/py-opendisplay"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 29
forks: 18
openIssues: 2
closedIssues: 13
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2025-12-27T21:39:17Z"
lastCommitAt: "2026-12-07T12:35:05Z"
lastReleaseAt: "2026-02-04T02:00:38Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 61
maintainers: ["g4bri3lDev", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3532539ab8ad30ef0101447c2cb6c8a0efa159b9196ee2d4a367ad08caf3535/OpenDisplay/py-opendisplay"
---

# py-opendisplay

Typed, async Python library (and `opendisplay` CLI) for OpenDisplay e-paper displays over **BLE or WiFi/LAN**:

- Image upload with fitting, rotation, 10 dithering algorithms, and measured per-panel colour palettes
- Partial (flicker-free) updates and firmware 3.0 drive modes, including rectangle and hold-code modes
- TLV device config read/write, with JSON import/export compatible with the Config Builder web tool
- Firmware 2.x encryption and firmware 3.0 claiming/key management
- OTA firmware updates: SMP for firmware 3.x (works on macOS), Nordic DFU / Silabs AppLoader for 2.x
- Passive advertisement parsing (battery, temperature, buttons), live sensors, NFC tag writes, LED/buzzer, deep sleep

## Installation

```bash
pip install py-opendisplay
```

Optional extras:
