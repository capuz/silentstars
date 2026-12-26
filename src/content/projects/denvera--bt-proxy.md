---
repo: "denvera/bt-proxy"
name: "bt-proxy"
description: "ESPHome-compatible Bluetooth Proxy for Raspberry Pi"
readmeQualityOk: true
url: "https://github.com/denvera/bt-proxy"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 68
forks: 20
openIssues: 2
closedIssues: 10
watchers: 4
contributors: 9
recentReleases: 2
createdAt: "2026-03-29T16:30:09Z"
lastCommitAt: "2026-12-26T23:41:44Z"
lastReleaseAt: "2026-12-26T23:10:43Z"
status: "thriving"
tags: []
healthScore: 82
undervaluedScore: 45
maintainers: ["denvera", "florian-asche", "psewar"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9ca3d2f892a646f29b78cc3529e1687bcf69226cc80b064786887c5c571c3b7/denvera/bt-proxy"
---

# bt-proxy

ESPHome-compatible Bluetooth Proxy for Raspberry Pi.

This implements the ESPHome [Bluetooth Proxy](https://esphome.io/components/bluetooth_proxy/) functionality in Python, allowing a Raspberry Pi to act as a BLE proxy for Home Assistant. It speaks the ESPHome Native API protocol so Home Assistant discovers and uses it exactly like an ESP32-based Bluetooth proxy.

WARNING: This project was coded largely with the assistance of an LLM. It works for me, but your mileage may vary.

## Features

- **BLE scanning** — passive and active scan modes, raw advertisement forwarding
- **Active connections** — GATT connect/disconnect, service discovery, read/write characteristics and descriptors, notifications
- **mDNS discovery** — automatically advertised so Home Assistant finds it
- **ESPHome Native API** — wire-compatible with `aioesphomeapi` / Home Assistant ESPHome integration

## Requirements

- Raspberry Pi (or any Linux machine) with a Bluetooth adapter
- [uv](https://docs.astral.sh/uv/) package manager
- BlueZ (installed by default on Raspberry Pi OS)

## Installation

```bash
git clone https://github.com/denvera/bt-proxy.git /opt/bt-proxy
cd /opt/bt-proxy
uv sync
```
