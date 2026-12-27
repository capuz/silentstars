---
repo: "thc1006/dra-voip"
name: "dra-voip"
description: "Kubernetes Dynamic Resource Allocation (DRA) driver for VoIP: each RTPengine relay Pod claims a fixed IP address and UDP port block, and Kamailio keeps each call on its relay."
readmeQualityOk: true
url: "https://github.com/thc1006/dra-voip"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["dra", "dynamic-resource-allocation", "kamailio", "kubernetes", "kubernetes-networking", "port-allocation", "rtp", "rtpengine", "sip", "udp"]
stars: 8
forks: 1
openIssues: 99
closedIssues: 262
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-03T06:33:44Z"
lastCommitAt: "2026-12-27T12:23:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 49
maintainers: ["thc1006"]
openGraphImageUrl: "https://opengraph.githubassets.com/38df76541391d2a83f4ef46a120e179ddfc4063d021ddedd63a167c88af071f5/thc1006/dra-voip"
---

# DRA VoIP

[繁體中文](https://github.com/thc1006/dra-voip/blob/HEAD/README.zh-TW.md)

DRA VoIP is a Kubernetes
[Dynamic Resource Allocation](https://kubernetes.io/docs/concepts/resource-management/dynamic-resource-allocation/)
(DRA) driver for VoIP. Each [RTPengine](https://github.com/sipwise/rtpengine)
relay Pod claims a fixed IP address and UDP port block, and the SIP proxy
[Kamailio](https://github.com/kamailio/kamailio) keeps each call on its relay.
In telecom, DRA often means the Diameter Routing Agent. Here it means the
Kubernetes feature.
