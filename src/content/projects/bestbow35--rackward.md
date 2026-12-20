---
repo: "Bestbow35/rackward"
name: "rackward"
description: "Self-hosted homelab discovery: a live network map down to the switch port, racks, change tracking, service checks, health, backups and alerts. One self-contained binary."
readmeQualityOk: true
url: "https://github.com/Bestbow35/rackward"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [73, 23]
topics: ["alerting", "golang", "homelab", "inventory", "mikrotik", "monitoring", "network-discovery", "network-map", "network-topology", "openwrt"]
stars: 88
forks: 15
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-29T18:44:27Z"
lastCommitAt: "2026-12-20T09:36:18Z"
lastReleaseAt: "2026-12-07T01:20:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 39
maintainers: ["Bestbow35", "robkleinpeter", "daytonjones"]
openGraphImageUrl: "https://opengraph.githubassets.com/475ae96c41536a8adc9e9018cf49c348c16f2c1963e60dc7a1873de5c3b826d1/Bestbow35/rackward"
---

# Rackward

> Keeps watch over your rack, and charts every port in it.

&nbsp;Questions, problems and ideas are welcome.

Self-hosted homelab discovery. Rackward reads your router, switches, access points, hypervisors and NAS
through their own read-only APIs, draws the physical topology down to the switch port, records
every change, checks every service it finds, watches disks, backups and updates, and sends one alert per
root cause when something breaks. Its **Home** page is a start page for the whole lab: every web app it found, with live
numbers from 169 apps' widgets, arranged by dragging and set up in the browser.

One Go binary with the web UI built in. It installs natively under systemd, on any Linux host or in a
Proxmox LXC; no container image is published yet.

[Download the latest release](https://github.com/Bestbow35/rackward/releases/latest), or see [Install](#install).

## Try it in one command

```sh
make build && ./rackward serve --demo        # or: ./rackward --demo
```
