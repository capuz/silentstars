---
repo: "eiler2005/ghostroute"
name: "ghostroute"
description: "Home-first managed routing for ASUS Merlin: sing-box + dnsmasq/ipset split routing, Reality/Vision egress, XHTTP/Naive/Karing client lanes, health and traffic observability."
readmeQualityOk: true
url: "https://github.com/eiler2005/ghostroute"
language: "Shell"
languages: ["Shell", "JavaScript", "TypeScript"]
languagePcts: [30, 25, 22]
topics: ["asus-router", "asuswrt-merlin", "dnsmasq", "iptables", "networking", "split-tunneling", "reality", "sing-box", "vless", "caddy"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-01T11:03:35Z"
lastCommitAt: "2026-12-05T12:23:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 51
maintainers: ["eiler2005"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e507341b52e47fa8d24d1c78819c605c4c12b0f50de96201c7219485e040984/eiler2005/ghostroute"
---

# GhostRoute

### Router-level Reality routing for ASUS Merlin: home ingress for mobile clients, Reality egress to VPS

**[Localized version ->](https://github.com/eiler2005/ghostroute/blob/HEAD/README-ru.md)**

Documentation policy: English docs are the developer-facing ground truth; the
Russian README is an operator-facing summary.

[Software versions and upgrade gates](https://github.com/eiler2005/ghostroute/blob/HEAD/docs/runtime-inventory.md) track reviewed
dependencies, qualified runtimes and deployment targets separately.
The [VPS software inventory](https://github.com/eiler2005/ghostroute/blob/HEAD/configs/vps-software-versions.json) records the
per-role deployed baseline and explicit compatibility holds.
The [compatibility matrix](https://github.com/eiler2005/ghostroute/blob/HEAD/docs/software-compatibility.md) explains tested
combinations, retained versions and client acceptance boundaries.
For Mac SSH over Tailscale and recovery over LAN or a bastion, see the
[router access guide](https://github.com/eiler2005/ghostroute/blob/HEAD/docs/router-management-access.md).
