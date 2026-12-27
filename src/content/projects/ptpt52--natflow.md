---
repo: "ptpt52/natflow"
name: "natflow"
description: "NATflow hack kernel module"
originalDescription: "NATflow hack kernel module"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ptpt52/natflow"
language: "C"
languages: ["C"]
languagePcts: [81]
stars: 62
forks: 23
openIssues: 6
closedIssues: 12
watchers: 5
contributors: 1
recentReleases: 1
createdAt: "2018-05-11T06:42:11Z"
lastCommitAt: "2026-12-27T07:22:37Z"
lastReleaseAt: "2026-12-27T05:34:01Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 53
maintainers: ["ptpt52"]
openGraphImageUrl: "https://opengraph.githubassets.com/29973d0d82b082fde86036db7cfcfb03aab02ac0065b2b6bd35a9bb2c78a5342/ptpt52/natflow"
---

# NATflow

Natflow is a Linux kernel module for IPv4/IPv6 forwarding, NAT, user authentication, QoS and traffic classification. It learns forwarding state from conntrack and can offload eligible flows on supported hardware.

Natflow learns bidirectional forwarding information from Linux routing, bridging, and conntrack. When subsequent packets hit the software fast-path table at ingress and pass checks, NAT, Layer 2 encapsulation, and transmission can be completed directly. Hardware offloading requires a matching kernel and driver.
