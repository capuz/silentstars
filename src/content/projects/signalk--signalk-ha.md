---
repo: "SignalK/signalk-ha"
name: "signalk-ha"
description: "This Home Assistant integration discovers available marine data from Signal K via REST and subscribes to live updates over WebSocket deltas exposing them as sensors."
readmeQualityOk: true
url: "https://github.com/SignalK/signalk-ha"
homepage: "https://signalk.org/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["home-assistant", "homeassistant-integration", "signalk", "signalk-server"]
stars: 9
forks: 7
openIssues: 4
closedIssues: 4
watchers: 3
contributors: 11
recentReleases: 4
createdAt: "2026-01-03T21:45:53Z"
lastCommitAt: "2026-12-31T11:28:13Z"
lastReleaseAt: "2026-12-26T16:54:59Z"
status: "thriving"
tags: ["hidden_gem", "funded", "fork_magnet"]
healthScore: 70
undervaluedScore: 77
maintainers: ["msallin", "alnavasa", "T3mpux"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a42eda74d97681713c9b2b9c9f5aa6f393ca87042a6090a42529988246dc796/SignalK/signalk-ha"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/signalk", "CUSTOM:https://www.openhomefoundation.org/"]
---

# Signal K (signalk_ha)

[Signal K](https://signalk.org) is an open marine data platform and standard. This integration connects it to Home Assistant, turning vessel data into native entities and automation‑ready notification events. It discovers data via REST, then updates entities via the Signal K WebSocket delta stream. Multiple instances are supported: each config entry represents one Signal K server and one vessel device.

## Installation

### HACS

To add the Signal K integration to your Home Assistant instance, use this My button:  
  

Ensure you have [HACS installed](https://www.hacs.xyz/docs/use/configuration/basic/) in your Home Assistant instance before clicking the button.

### Manual installation

If you prefer to install manually:

1. Download the latest release ZIP from `https://github.com/SignalK/signalk-ha/releases`.
2. Extract the ZIP and copy `custom_components/signalk_ha` into your Home Assistant `config/custom_components` directory.
3. Restart Home Assistant.
