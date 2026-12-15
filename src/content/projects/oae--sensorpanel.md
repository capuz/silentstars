---
repo: "oae/sensorpanel"
name: "sensorpanel"
description: "Turn cheap USB LCD panels into pro-grade hardware monitors. Real sensors, custom themes, one binary."
readmeQualityOk: true
url: "https://github.com/oae/sensorpanel"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["cli", "cpu-monitor", "cross-platform", "dashboard", "golang", "gpu-monitor", "hardware-monitor", "lcd-display", "linux", "macos"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-01-30T16:59:24Z"
lastCommitAt: "2026-12-15T16:58:27Z"
lastReleaseAt: "2026-01-31T05:02:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 55
undervaluedScore: 30
maintainers: ["oae"]
openGraphImageUrl: "https://opengraph.githubassets.com/db4f694902a858eee6415852a88ea4274b8363108f6dd1806c1560bfe2a0bf7c/oae/sensorpanel"
---

# SensorPanel

A cross-platform CLI tool for driving USB LCD displays as real-time system monitoring dashboards.

  &nbsp;&nbsp;

The bundled `caelestia` (left) and `trofeo` (right) themes, rendered by the
native renderer in portrait orientation with sample data. See
[Bundled themes](#bundled-themes).

## Features

- **Multi-device support** - Modular device profiles for different USB displays
- **Easy device contribution** - Interactive wizard to add support for new panels
- **Real-time monitoring** - CPU, GPU (NVIDIA/AMD), RAM, disk, network, hostname, and motherboard (fans, voltages, DIMM temperatures) stats
- **Media display modes** - Static images, animated GIFs, and a now-playing dashboard
- **Music dashboard** - Cover art, song metadata, progress waveform, and synchronized lyrics
- **Regional USB updates** - Sends only changed rectangles when the panel protocol supports it
- **Dynamic sensor config** - Enable/disable sensors and configure options at runtime
- **Bundled themes** - `caelestia` and `trofeo` ship inside the binary and install themselves on first use
- **Theme renderer selection** - Use Chrome-rendered web themes or low-overhead native JSON themes
- **Local…
