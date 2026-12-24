---
repo: "wmcparla/dragoman"
name: "dragoman"
description: "Manage the switches you already own from a UniFi Network controller: Cisco, OpenWrt, and starting points for MikroTik, Juniper, Omada and Netgear"
readmeQualityOk: true
url: "https://github.com/wmcparla/dragoman"
language: "Python"
languages: ["Python", "Go"]
languagePcts: [63, 36]
topics: ["catalyst", "cisco", "docker", "homelab", "network-automation", "unifi", "unifi-network", "help-wanted", "juniper", "junos"]
stars: 121
forks: 8
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 3
recentReleases: 10
createdAt: "2026-12-21T03:13:50Z"
lastCommitAt: "2026-12-24T10:48:23Z"
lastReleaseAt: "2026-12-23T21:21:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 26
maintainers: ["wmcparla", "ryandenyer"]
openGraphImageUrl: "https://opengraph.githubassets.com/99c3bfca14d0adb084b8ed1081d21e39c1561f1159b22f41ec9411c2893943bf/wmcparla/dragoman"
---

# dragoman

Manage the switches you already own from a UniFi Network controller, alongside your UniFi gear.

An agent speaks UniFi's device protocol to the controller (inform, adoption, configuration) and drives the real
switch: it reports the switch's ports, counters, MAC table and LLDP neighbours, and turns the controller's
configuration into the switch's own. The controller adopts it, shows it in its device list and topology, and
configures it like any of its own switches.
