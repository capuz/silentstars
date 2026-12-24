---
repo: "CJNE/ha-myenergi"
name: "ha-myenergi"
description: "Home Assistant integration for MyEnergi devices"
readmeQualityOk: true
url: "https://github.com/CJNE/ha-myenergi"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["myenergi", "ev-charging", "home-assistant", "green-energy"]
stars: 223
forks: 57
openIssues: 21
closedIssues: 188
watchers: 19
contributors: 29
recentReleases: 0
createdAt: "2021-08-29T21:26:31Z"
lastCommitAt: "2026-12-24T10:48:38Z"
lastReleaseAt: "2021-09-07T12:30:37Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero", "community_hub"]
healthScore: 97
undervaluedScore: 41
maintainers: ["claude", "AJediIAm"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b112380ab56e95a9a2443aab01f056ef31f9b009906177ce119e15d417a7a15/CJNE/ha-myenergi"
discussionCount: 63
---

# Myenergi for Home Assistant

Myenergi custom component for [Home Assistant](https://home-assistant.io).
This component will make all supported [myenergi](https://myenergi.com) devices connected to your myenergi hub accessible in Home Assistant.
The energy sensors are fully compatible with the energy dashboard in Home Assistant.

It will create HA devices depending on what you have installed:

- Hub

  - Grid power sensor (W)
  - Grid voltage sensor (V)
  - Grid frequency sensor (Hz)
  - Generation power sensor (W)
  - Total charging power sensor (W); car charging and Eddi heating together
  - Home power sensor (W); consumed power that is not charging, heating, generation and export
  - Energy generated today sensor (kWh)
  - Energy exported today sensor (kWh)
  - Energy imported today sensor (kWh)
  - Green energy today sensor (kWh); this is the amount of generated energy that was used for charging or heating instead of being exported

- Zappi
