---
repo: "fjordnode/asahi-battery-tui"
name: "asahi-battery-tui"
description: "Battery, power, temperature, and hardware-calibrated per-app/process Watt monitor TUI for Asahi Linux"
readmeQualityOk: true
url: "https://github.com/fjordnode/asahi-battery-tui"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-15T21:47:02Z"
lastCommitAt: "2026-12-19T09:30:46Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 10
maintainers: ["fjordnode"]
openGraphImageUrl: "https://opengraph.githubassets.com/78598d30157cc156084d6ebcbc1d78b0f4715e782d648518246331dec4c9e40f/fjordnode/asahi-battery-tui"
---

# asahi-battery-tui

A lightweight Rust terminal UI for monitoring battery health, power draw, temperatures, sleep drain, and **hardware-calibrated per-app & per-process Watt draw** on **Asahi Linux (Apple Silicon Macs)** — with automatic fallbacks for generic x86/ARM Linux laptops.

## Features

- **Battery & Charger Telemetry** — Live charge percentage, discharge/charge rate (W), voltage, current, temperature, wear %, cycle count, time remaining, and USB-C PD port status from `/sys/class/power_supply`.
- **Hardware-Calibrated Per-App & Per-Process Watt Draw** —
  - Directly integrates Asahi `macsmc_hwmon` hardware rails (`Total System Power`, `SoC PMVC` / `Heatpipe Power`, and `E-cluster`/`P-cluster` shunts) fused with `cpufreq/policy*/stats/time_in_state` DVFS active frequencies, so **live Watt draw works both on battery and while charging/on AC** across M1, M1 Pro/Max, M2, M2 Pro/Max, and M3 models.
  - Tracks per-process GPU engine nanoseconds from DRM `/proc/<pid>/fdinfo/*` paired with Apple AGX `agx_stats` (`power_mw`, `busy_ns`), plus block storage I/O from `/proc/<pid>/io`.
