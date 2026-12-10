---
repo: "Csontikka/ha-mikrotik-extended"
name: "ha-mikrotik-extended"
description: "Full RouterOS management for Home Assistant: monitor, control and automate your entire MikroTik network"
readmeQualityOk: true
url: "https://github.com/Csontikka/ha-mikrotik-extended"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hacs", "home-assistant", "homeassistant-integration", "mikrotik", "mikrotik-router"]
stars: 42
forks: 8
openIssues: 3
closedIssues: 39
watchers: 1
contributors: 23
recentReleases: 0
createdAt: "2026-04-02T17:11:50Z"
lastCommitAt: "2026-12-10T15:51:42Z"
lastReleaseAt: "2026-04-08T09:50:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 97
undervaluedScore: 45
maintainers: ["Csontikka", "IvoLeal72", "nerodoxus"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3cffd092919cb2b269b5fe2dea3abfe26418ff955ba31f6da63a1a7f7d7c33c/Csontikka/ha-mikrotik-extended"
fundingLinks: ["GITHUB:https://github.com/Csontikka", "BUY_ME_A_COFFEE:https://buymeacoffee.com/Csontikka"]
---

# MikroTik Extended — Home Assistant Integration

> **Note:** For best viewing experience, read this documentation on [GitHub](https://github.com/Csontikka/ha-mikrotik-extended).

Full-featured Home Assistant integration for MikroTik routers running **RouterOS 7+**. Monitor system resources, control firewall rules, track network devices, manage WireGuard peers, containers, and more — all from your HA dashboard. Supports multiple routers simultaneously.

## Comparison with the core integration

Home Assistant ships its own `mikrotik` integration, and it grew a lot in 2026: the
**2026.9** release added PoE control, interface switches and link status, and **2026.10**
adds a reconfigure flow and the removal of interfaces that disappeared. The table below is
a snapshot taken on **20 October 2026**, checked against the source of both projects, with
the core integration as in the **2026.10.2** release. It will be checked again when 2026.11
is released.

The two can be installed side by side. This one is a standalone integration with its own
domain, `mikrotik_extended`, so nothing conflicts.
