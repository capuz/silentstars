---
repo: "jollyjinx/sma2mqtt"
name: "sma2mqtt"
description: "sma2mqtt - autodiscover and publish SMA inverters and Sunny Home Manager to MQTT. Docker container provided."
readmeQualityOk: true
url: "https://github.com/jollyjinx/sma2mqtt"
language: "Swift"
languages: ["Swift"]
languagePcts: [96]
topics: ["mqtt", "sma", "speedwire", "inverter", "sunny-home-manager", "netspot", "home-assistant", "node-red"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-02-24T12:24:34Z"
lastCommitAt: "2027-01-01T11:38:05Z"
lastReleaseAt: "2026-07-27T17:00:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 85
undervaluedScore: 38
maintainers: ["jollyjinx"]
openGraphImageUrl: "https://opengraph.githubassets.com/c0032d5f3f622351c8744fe556c1a892f799d0095761783db0b91207f8d1fbdb/jollyjinx/sma2mqtt"
---

# sma2mqtt

sma2mqtt discovers SMA solar devices on a local network, decodes Sunny Home Manager and inverter data, and publishes normalized values to MQTT. It combines multicast discovery, HTTP device bootstrap, SMA Speedwire/UDP polling, bundled object metadata, and configurable publication throttling.

## How it works

1. `SMALighthouse` joins the configured SMA multicast group and periodically sends discovery packets.
2. Each discovered address is represented by an `SMADevice` actor.
3. A device first attempts HTTPS/HTTP bootstrap to learn its name, object metadata, translations, and supported object IDs.
4. Inverters are polled over SMA UDP; Sunny Home Manager OBIS announcements are decoded directly from multicast.
5. Values are normalized and published below the configured MQTT base topic.

HTTP bootstrap failure does not stop UDP discovery. Bundled metadata and translations provide a fallback when device-specific resources cannot be loaded.
