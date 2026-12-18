---
repo: "BDhackers009/taskbar-pulse"
name: "taskbar-pulse"
description: "CPU, GPU, RAM, network and CPU temperature in your Windows taskbar. One ~300 KB exe, no installer, no telemetry, ~9 MB RAM."
readmeQualityOk: true
url: "https://github.com/BDhackers009/taskbar-pulse"
language: "C++"
languages: ["C++"]
languagePcts: [97]
topics: ["cpp", "cpu-monitor", "gpu-monitor", "lightweight", "network-monitor", "no-telemetry", "portable", "system-monitor", "taskbar", "win32"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-11-16T15:27:57Z"
lastCommitAt: "2026-12-18T09:56:35Z"
lastReleaseAt: "2026-11-17T14:05:02Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 75
undervaluedScore: 40
maintainers: ["BDhackers009"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0a65c220e06a1265162780776b432c360dbe60260bb59cf2b4f98e9a234017b/BDhackers009/taskbar-pulse"
---

A 309 KB native widget. No installer, no runtime, no telemetry.

## What is this?

A native Windows 11 taskbar widget for CPU, GPU, memory, network and the ACPI thermal zone. It is one C++20 exe built on Win32 and Direct2D, with no installer, runtime, admin rights or telemetry.

Built with AI assistance, then reviewed, tested and benchmarked by hand.

## Features

- CPU, GPU, RAM and the ACPI thermal zone, with fixed columns. The thermal zone is off by default and shows a dash when the firmware value is missing or implausible.
- Network up and down from the interface Windows actually routes through.
- Per-metric warning and critical colours.
- Multi-GPU support: automatic or pinned to one adapter.
- Taskbar-native: drag, lock, borderless; follows light/dark, DPI, Explorer restarts and virtual desktops.
- Readable on any accent, with contrast-checked check marks and switches.
- Keyboard settings with Tab, arrows, Space and Esc.
