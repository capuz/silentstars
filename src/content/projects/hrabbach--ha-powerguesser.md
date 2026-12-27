---
repo: "hrabbach/ha-powerguesser"
name: "ha-powerguesser"
description: "Home Assistant integration that learns per-device power fingerprints from whole-house consumption (NILM) and validates them against smart plugs"
readmeQualityOk: true
url: "https://github.com/hrabbach/ha-powerguesser"
homepage: "https://rabbit-systems.de/en/powerguesser-home-assistant/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [71, 27]
topics: ["energy", "hacs", "hacs-integration", "home-assistant", "homeassistant", "nilm"]
stars: 28
forks: 1
openIssues: 9
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-23T11:48:00Z"
lastCommitAt: "2026-12-27T15:40:53Z"
lastReleaseAt: "2026-12-07T10:28:37Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 61
undervaluedScore: 22
maintainers: ["release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/11a7335d18a00e9c1d6d97b62ba822ba35ea3719e1a32bb96ddf302c251cba79/hrabbach/ha-powerguesser"
---

# PowerGuesser

PowerGuesser is a Home Assistant custom integration for non-intrusive load monitoring (NILM).
It learns the power fingerprints of individual household devices from the whole-house signal you
already have configured in the Energy dashboard, then estimates and tracks the energy use of
consumers that cannot be metered directly.

Day-to-day detection runs **locally and deterministically** from the learned signatures: no cloud
and no AI. An OpenAI-compatible LLM endpoint is used **only during the learning
(pattern-detection) phase**.

## Requirements

- Home Assistant **2026.11.0** or newer.
- Energy dashboard sources configured, including at least the grid `stat_rate` power entity
  (solar and battery are used when present).
- An OpenAI-compatible LLM endpoint (base URL, API key, model) for the learning phase.
- About **three weeks** of data before validated candidates can be discovered.

## Installation

PowerGuesser is installed as a custom repository in Home Assistant's built-in Marketplace (HACS
is part of HA since 2026.11).
