---
repo: "3735943886/rusthinq-local"
name: "rusthinq-local"
description: "Local LG appliances control through rusthinq, as IL devices"
readmeQualityOk: true
url: "https://github.com/3735943886/rusthinq-local"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["home-assistant", "lg-thinq", "rusthinq", "custom-component", "iot", "smarthome"]
stars: 6
forks: 2
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-11-01T01:25:51Z"
lastCommitAt: "2026-12-18T22:23:11Z"
lastReleaseAt: "2026-11-07T03:32:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["3735943886", "salbang", "saya6k"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a7755e72af70b0d5e76026523ed140e0d05d6dfe691f53f18d631bcc7f89f03/3735943886/rusthinq-local"
---

# rusthinq for Home Assistant

Local control of LG ThinQ appliances in Home Assistant through [rusthinq](https://github.com/3735943886/rusthinq),
without an MQTT broker or an add-on. Home Assistant runs the rusthinq daemon itself; the appliances connect to it
instead of LG's cloud, and their drivers' output becomes Home Assistant devices and entities through an embedded
[IL device](https://github.com/3735943886/ildevice-homeassistant) hub.

## Requirements

- Home Assistant 2025.1.3 or later.
- LG appliances must be able to reach this Home Assistant host on TCP 443 and 8883 (or alternative ports via router
  DNAT; see [Ports](#ports)).
- For new installations, see [Connecting appliances](#connecting-appliances). Appliances already provisioned for an
  existing rusthinq can keep their CA and device setup when you [restore its backup](#restoring-from-a-backup).
