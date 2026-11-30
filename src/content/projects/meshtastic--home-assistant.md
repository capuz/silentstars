---
repo: "meshtastic/home-assistant"
name: "home-assistant"
description: "Home Assistant Integration for Meshtastic"
readmeQualityOk: true
url: "https://github.com/meshtastic/home-assistant"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [71, 27]
topics: ["home-assistant", "meshtastic"]
stars: 447
forks: 76
openIssues: 30
closedIssues: 50
watchers: 16
contributors: 37
recentReleases: 0
createdAt: "2024-11-10T00:49:22Z"
lastCommitAt: "2026-11-30T19:28:18Z"
lastReleaseAt: "2025-03-26T21:26:47Z"
status: "thriving"
tags: ["funded"]
healthScore: 91
undervaluedScore: 34
maintainers: ["jamesarich", "renovate[bot]", "kernel-oops"]
openGraphImageUrl: "https://opengraph.githubassets.com/8881183ae1ff44e46264242f77c9566b2bc25b3eb8f689f28edae8761b9cd468/meshtastic/home-assistant"
fundingLinks: ["GITHUB:https://github.com/meshtastic", "OPEN_COLLECTIVE:https://opencollective.com/meshtastic"]
discussionCount: 19
---

# Home-Assistant Meshtastic Integration




_Home Assistant Integration for [Meshtastic](https://www.meshtastic.org)._

Supported Features:
 * Add meshtastic devices as gateways to interact with the mesh
   * Supports TCP, Serial & Bluetooth connection (also works with [Bluetooth Proxy](https://esphome.io/components/bluetooth_proxy.html))
   * Home Assistant Zeroconf, Bluetooth & USB-Serial Auto-Discovery 
   * Select which meshtastic nodes should be imported to home assistant
 * Meshtastic node metrics
 * Record received messages
 * Send messages (as direct message or on broadcast channel)
 * Record node position (as device tracker)
 * Device triggers & actions for automations
 * Various other service actions (e.g.
