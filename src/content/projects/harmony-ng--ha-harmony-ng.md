---
repo: "Harmony-NG/ha-harmony-ng"
name: "ha-harmony-ng"
description: "Home Assistant integration for Logitech Harmony Hubs running Harmony-NG: activities, devices, remotes and Bluetooth hosts, pushed live over WebSocket"
readmeQualityOk: true
url: "https://github.com/Harmony-NG/ha-harmony-ng"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hacs", "home-assistant", "home-assistant-component", "home-assistant-custom", "home-assistant-integration", "homeassistant", "harmony-ng", "harmony-hub", "harmony-remote", "logitech-harmony"]
stars: 43
forks: 3
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-05T15:15:15Z"
lastCommitAt: "2026-12-29T22:51:21Z"
lastReleaseAt: "2026-11-09T20:38:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 82
undervaluedScore: 35
maintainers: ["alexdelprete", "dependabot[bot]", "aurelmarius"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e459bb6972533c6ffab495ec26e7d8fe5d6b3c7df01f6ce9f1caa3aea30b803/Harmony-NG/ha-harmony-ng"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/alexdelprete"]
---

# Harmony-NG

Home Assistant integration for a Logitech Harmony Hub running the open-source
[harmony-ng](https://github.com/Harmony-NG/harmony-ng) firmware. The Hub pushes every change over a
WebSocket, so activities, remotes and Bluetooth hosts update in Home Assistant the moment they
change, without polling. The integration replaces the core Harmony integration for these Hubs, which
no longer speak the Logitech protocol.

## Supported devices

- Logitech Harmony Hub (the base of the Elite, Ultimate, Companion and Smart Control bundles)
  running harmony-ng with the event bus (`api_version` 2 or newer). Older harmony-ng releases and
  stock Logitech firmware are not supported.
- RF remotes paired with the Hub: Harmony Elite, Ultimate, Companion and Smart Control. Each remote
  is a device of its own, identified by its unit id when the remote's firmware reports it. With
  several Hubs, a remote belongs to the one that heard it last.
- Bluetooth hosts paired with the Hub appear as connectivity sensors.
