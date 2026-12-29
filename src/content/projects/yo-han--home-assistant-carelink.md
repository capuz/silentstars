---
repo: "yo-han/Home-Assistant-Carelink"
name: "Home-Assistant-Carelink"
description: "Unofficial Home Assistant Carelink Component"
readmeQualityOk: true
url: "https://github.com/yo-han/Home-Assistant-Carelink"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["hassio", "home-assistant", "carelink", "hacs", "hassio-integration", "medtronic", "diabetic"]
stars: 44
forks: 29
openIssues: 9
closedIssues: 93
watchers: 2
contributors: 17
recentReleases: 0
createdAt: "2022-11-30T00:00:29Z"
lastCommitAt: "2026-12-29T17:50:39Z"
lastReleaseAt: "2023-02-06T22:48:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 88
undervaluedScore: 61
maintainers: ["yo-han", "dependabot[bot]", "holger-velke"]
openGraphImageUrl: "https://opengraph.githubassets.com/d16348c220d183996b6e345eba04e72add8873e5f936003b6f4a611c236af218/yo-han/Home-Assistant-Carelink"
fundingLinks: ["GITHUB:https://github.com/yo-han"]
---

# CareLink for Home Assistant

See glucose readings, trends and pump data from [Medtronic CareLink](https://carelink.minimed.eu) in Home Assistant. You can also upload readings and treatments to Nightscout.

[Installation](#installation) · [Docker and Python](#other-ways-to-get-login-data) · [Nightscout](#nightscout) · [Supported devices](#supported-devices) · [Connection alerts](#connection-alerts) · [Battery triggers](#battery-triggers) · [Dashboard card](#dashboard-card)

**Enjoying the integration?** If you'd like to say thanks, you can support my work here.

## Installation

**Requires Home Assistant 2024.12.0 or later.** Earlier releases of this integration advertised 2023.1.0, but Home Assistant versions before 2024.12 lack the blood glucose sensor class used by CareLink. If you run an older version, update Home Assistant before installing this release. Existing entries on supported versions need no changes.

The **Carelink Integration** is in **Settings → Marketplace**. The **Carelink Token Generator** is a separate app under **Settings → Apps** on Home Assistant OS. Add the repository URL only in the app store.
