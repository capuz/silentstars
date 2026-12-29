---
repo: "emigcm98/kubendt"
name: "kubendt"
description: "Platform for deploying, visualizing, and managing network topologies, or digital twins, on Kubernetes."
readmeQualityOk: true
url: "https://github.com/emigcm98/kubendt"
homepage: "https://kubendt.org"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [65, 21]
topics: ["cloud-native", "digital-twin", "kubernetes", "network-digital-twin", "network-emulation", "orchestration"]
stars: 28
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 5
createdAt: "2026-07-08T11:37:22Z"
lastCommitAt: "2026-12-29T11:26:04Z"
lastReleaseAt: "2026-11-07T15:49:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["emigcm98"]
openGraphImageUrl: "https://opengraph.githubassets.com/9a2e8e2003fa5aa507a3573d008a855863abb8e329e5739c959be7909a7cfcb7/emigcm98/kubendt"
---

# KubeNDT

> Last reviewed: 29 Dec 2026

**KubeNDT** is a platform for deploying and operating virtual network topologies on Kubernetes.

You define your topology as a JSON file (nodes, links, images, replicas) and KubeNDT deploys it into your cluster and shows it as a live graph in the dashboard. From there you can apply a network configuration (IP addresses, routes, NAT, OSPF, bridging…) across all nodes at once, open a shell into any of them, add or remove nodes on the fly, and monitor interface states in real time. Any container image that stays running works as a node (see Requirements).

Network configuration is abstracted through a **driver and capability system**: regardless of what image a node runs, the same declarative actions apply. The driver takes care of translating them into the right commands for that node type.

## License

Copyright (C) 2026 Emilio García de la Calera Molina

**KubeNDT** is licensed under the GNU Affero General Public License v3.0 or later (AGPL-3.0-or-later).

You may use, modify, and distribute this software under the terms of the AGPL-3.0-or-later license.

Commercial licensing may be available in the future.
