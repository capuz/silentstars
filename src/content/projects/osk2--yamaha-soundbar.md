---
repo: "osk2/yamaha-soundbar"
name: "yamaha-soundbar"
description: "Yamaha soundbar integration for Home Assistant."
readmeQualityOk: true
url: "https://github.com/osk2/yamaha-soundbar"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "custom-component", "yamaha"]
stars: 39
forks: 13
openIssues: 7
closedIssues: 20
watchers: 5
contributors: 19
recentReleases: 0
createdAt: "2022-07-04T03:55:50Z"
lastCommitAt: "2026-12-22T12:46:28Z"
lastReleaseAt: "2026-04-22T15:18:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 42
maintainers: ["catduckgnaf", "furenberger"]
openGraphImageUrl: "https://opengraph.githubassets.com/f92b392958ab2811c5f43b7354de09c809e3207c04463e0f5f12955f9a5851d7/osk2/yamaha-soundbar"
discussionCount: 6
---

# Yamaha Soundbar

Control Yamaha soundbars that use the Linkplay A118 module from Home Assistant, over your local network.

## Supported models

| Model | Status |
| --- | --- |
| YAS-109, YAS-209 | Tested |
| ATS-1090, ATS-2090 | Used by contributors and users |
| SR-X40A, SR-X50A, ATS-X500 | Not supported: they use a different Linkplay API |
| MusicCast models such as the YAS-706 | Not supported: use the built-in [Yamaha MusicCast integration](https://www.home-assistant.io/integrations/yamaha_musiccast/) |

For the SR-X40A, see [ha-yamaha-srx40a](https://github.com/SpaceRichard/ha-yamaha-srx40a). That project has not verified the SR-X50A or ATS-X500.

## Installation

Home Assistant 2024.11.0 or newer is required.

1. Install with HACS using the button above, or copy `custom_components/yamaha_soundbar` to `<config directory>/custom_components/yamaha_soundbar`.
2. Restart Home Assistant.
3. Go to **Settings > Devices & services**. If your soundbar was discovered, confirm it. Otherwise select **Add integration > Yamaha Soundbar** and enter its host name or IP address.

A fixed IP address (DHCP reservation) for the soundbar is recommended.
