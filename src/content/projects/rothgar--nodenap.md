---
repo: "rothgar/nodenap"
name: "nodenap"
description: "Put your nodes to sleep. Save money. Help the planet."
readmeQualityOk: true
url: "https://github.com/rothgar/nodenap"
homepage: "https://rothgar.github.io/nodenap/"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["homelab", "kubernetes"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-23T06:31:47Z"
lastCommitAt: "2026-12-01T21:51:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 35
maintainers: ["rothgar"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1468378786/37f84824-b75f-4021-9017-976cccf4a8b8"
---

# nodenap

Power your homelab's machines on and off automatically, so your Kubernetes
cluster uses (and pays for) only the hardware it needs right now.

Homelabs are usually a mix: a few mini PCs, a GPU workstation, an old server,
some Raspberry Pis. They draw very different amounts of power and can run
different workloads. nodenap:

- **wakes the cheapest machine that can run a pending pod**: it remembers each
  powered-off machine's capabilities (CPU, memory, GPUs, architecture, labels,
  taints), so a GPU job wakes a GPU box and a small pod wakes a mini PC;
- **powers off idle machines**, least efficient first, once their pods fit
  elsewhere;
- **knows what power costs right now**: time-of-use tariffs, live prices
  (e.g. from Home Assistant), solar surplus and home batteries;
- **switches machines however they can be switched**: Wake-on-LAN, smart
  plugs (Shelly, Tasmota, anything in Home Assistant), IPMI, Redfish, the
  Talos API, Sidero Omni, or SSH.

Powered-off machines **stay in the cluster** as Nodes. Nothing is deleted.
