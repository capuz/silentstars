---
repo: "omarchy-QOL/omarchy-btop-activity"
name: "omarchy-btop-activity"
description: "Low-overhead btop access from the Omarchy bar with live CPU, RAM, GPU, and temperature meters."
readmeQualityOk: true
url: "https://github.com/omarchy-QOL/omarchy-btop-activity"
homepage: "https://omarchyplugins.com/plugin.html?id=ilyazar.btop"
language: "QML"
languages: ["QML", "JavaScript"]
languagePcts: [53, 20]
topics: ["btop", "monitoring-tool", "omarchy", "omarchy-plugin", "quickshell", "omarchy-qol"]
stars: 21
forks: 5
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-08-12T12:56:05Z"
lastCommitAt: "2026-12-26T10:30:17Z"
lastReleaseAt: "2026-08-15T17:00:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 47
maintainers: ["ilyaZar", "filip-spaldon", "gw7523"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b9a940a48f8697676fa7e784763bce3beeed47a5b950159e12eea6597debb83/omarchy-QOL/omarchy-btop-activity"
---

# btop activity for Omarchy

Brings btop back to the Omarchy bar, with CPU, RAM, GPU usage, VRAM and
temperature readings. In isolated tests on an Intel Core i7-4790, the widget
added roughly 10 MiB of RAM while idle; idle telemetry used about 0.2% of one
logical CPU.

## Demo

See btop launch from the bar, switch between floating and tiled layouts, apply a
250 ms refresh interval live, and open or close with a configurable shortcut.

<https://github.com/user-attachments/assets/5bb7eee8-c020-4e94-bcee-53794f928003>

### Features

- applies settings live to the running btop application
- keeps btop settings across reboots without touching the normal `btop.conf`

## Quickstart

```bash
omarchy plugin add https://github.com/omarchy-QOL/omarchy-btop-activity --enable
```

The plugin starts with the information Linux already provides: CPU and RAM
usage, available temperature sensors, and any GPU readings exposed by your
driver. Omarchy already includes btop and Fastfetch. If GPU readings are
missing, see the [optional hardware setup](#optional-hardware-setup) for your
hardware. The plugin detects supported tools automatically.

After installation:
