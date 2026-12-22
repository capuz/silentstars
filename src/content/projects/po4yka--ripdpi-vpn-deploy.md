---
repo: "po4yka/ripdpi-vpn-deploy"
name: "ripdpi-vpn-deploy"
description: "Layered IaC (Terraform → cloud-init → Ansible → SOPS) for a four-tier VPN stack: VLESS+REALITY, XHTTP, Hysteria2, AmneziaWG. DPI/TSPU-aware. Disposable nodes, per-device keys, no admin panel."
readmeQualityOk: true
url: "https://github.com/po4yka/ripdpi-vpn-deploy"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["amneziawg", "ansible", "infrastructure-as-code", "reality", "sops", "terraform", "vless", "vpn", "xhttp", "xray"]
stars: 5
forks: 1
openIssues: 2
closedIssues: 28
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-05-10T11:07:32Z"
lastCommitAt: "2026-12-22T12:59:57Z"
lastReleaseAt: "2026-12-12T05:41:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 71
maintainers: ["po4yka", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/0b6eb4a4dd0a049261f72777d674a7f0bf9126bd1d8d5792ae9cf31562239c81/po4yka/ripdpi-vpn-deploy"
---

# vpn-deploy

Reproducible infrastructure for a small VPN service on a filtered network path. The path does deep packet inspection: it inspects SNI, fingerprints TLS-in-TLS, probes servers actively and throttles UDP. Four transport tiers answer these behaviours, and each tier has a different wire shape. The [threat model](https://github.com/po4yka/ripdpi-vpn-deploy/blob/HEAD/docs/explanation/threat-model.md) maps each observed behaviour to its design answer.

Nodes are disposable. When an address is listed, recreate the node from Git and encrypted secrets; do not repair it in place.

## Service at a glance

> **Note**
>
> The [verified deployment snapshot](https://github.com/po4yka/ripdpi-vpn-deploy/blob/HEAD/docs/reference/deployment-status.md) records the four-host service checked on **4 November 2026 at 05:55 UTC** and the separate security-report audit at **09:00 UTC**. It is dated evidence, not a live status page. New commits on `main` do not update running servers.
