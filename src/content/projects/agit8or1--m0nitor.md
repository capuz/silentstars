---
repo: "agit8or1/m0nitor"
name: "m0nitor"
description: "Self-hosted traffic and security monitoring for firewalls, routers and switches: NetFlow/IPFIX/sFlow, syslog and IDS with explainable findings. Verified on OPNsense; syslog parsers for 20+ vendors."
readmeQualityOk: true
url: "https://github.com/agit8or1/m0nitor"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["akvorado", "fastapi", "firewall", "netflow", "network-monitoring", "opnsense", "pfsense", "security", "self-hosted", "suricata"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-29T23:26:27Z"
lastCommitAt: "2026-12-17T22:58:19Z"
lastReleaseAt: "2026-10-31T19:42:17Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 66
maintainers: ["agit8or1", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae7350089f2ec8472d8304716d984253b6b23a6799c72685be0b0f430867bf8a/agit8or1/m0nitor"
---

See where your traffic goes, which servers talk to whom, and what deserves a closer look — with the evidence behind every finding.

Devices only **send** telemetry — NetFlow v5/v9, IPFIX, sFlow, remote syslog and optional SNMP. m0nitor never sits in
the forwarding path: if it stops, your traffic is unaffected.

> **Pre-release.** m0nitor runs in production on the maintainer's network, but there is no installer yet and
> interfaces may change between versions. See the [roadmap](https://github.com/agit8or1/m0nitor/blob/HEAD/docs/ROADMAP.md) and [changelog](https://github.com/agit8or1/m0nitor/blob/HEAD/CHANGELOG.md).

## Development status

**Development completion 95%** · **Testing & validation 79%** · **Production readiness 63%** — 140 current-release features (v1.84, as of 2026-12-16). 41 implemented features await verification on real traffic; 10 are not yet fully implemented; 21 future-release items are not counted.

Vendors: **1 of 24** verified on real hardware; 20 vendor parsers and 3 generic profiles pass synthetic tests only.
