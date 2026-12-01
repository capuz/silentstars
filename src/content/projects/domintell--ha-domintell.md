---
repo: "Domintell/ha_domintell"
name: "ha_domintell"
description: "Control Domintell installations from Home Assistant"
readmeQualityOk: true
url: "https://github.com/Domintell/ha_domintell"
homepage: "https://www.domintell.com/en/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "domintell", "home-assistant-integration", "home-automation"]
stars: 10
forks: 7
openIssues: 1
closedIssues: 15
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2025-03-28T14:45:35Z"
lastCommitAt: "2026-12-01T11:55:13Z"
lastReleaseAt: "2026-01-20T13:30:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 84
maintainers: ["sgonnella", "frenck", "Eppiedude"]
openGraphImageUrl: "https://opengraph.githubassets.com/64db2c4e966f2094ba73e46f952aa5fcf2b2156fee79aff028ef5c6c0505fe4b/Domintell/ha_domintell"
---

# Domintell Integration for Home Assistant

This integration allows Home Assistant to connect and interact with Domintell home automation installations. It provides control and monitoring of various Domintell devices, enabling seamless integration into your smart home ecosystem.

## High-Level Description

Domintell is a robust and flexible home automation system known for its reliable wired technology. This integration bridges the gap between your Domintell installation and Home Assistant, allowing you to control lights, switches, sensors, and more through the Home Assistant interface.

## Installation

### Prerequisites

- A functioning Domintell installation with a network interface (e.g., a Master or a DNET).
- Home Assistant installation.
- Knowledge of your Domintell system's configuration, including module addresses.

### Enable the API

You have to enable the local API to allow Home Assistant to communicate with your Domintell installation. Do this in GoldenGate application:

- **NewGen DGQG without DNET02 (DGQG02/04/...):**
  Domintell Pilot/LightProtocol on WebSocket (17481/tcp) must be enable in the
  parameter dialog of the DGQG02/04/... module.
