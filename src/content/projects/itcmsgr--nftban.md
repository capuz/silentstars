---
repo: "itcmsgr/nftban"
name: "nftban"
description: "NFTBan is an open-source Linux Intrusion Prevention System (IPS) and firewall manager built on nftables, designed to integrate cleanly with modern Linux security stacks."
readmeQualityOk: true
url: "https://github.com/itcmsgr/nftban"
homepage: "https://nftban.com"
language: "Shell"
languages: ["Shell", "Go"]
languagePcts: [66, 33]
topics: ["fail2ban", "firewall", "linux", "nftables", "security", "almalinux", "centos", "rocky", "rocky-linux", "rockylinux"]
stars: 9
forks: 2
openIssues: 7
closedIssues: 30
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2025-09-01T20:06:56Z"
lastCommitAt: "2026-12-31T11:26:54Z"
lastReleaseAt: "2026-12-30T15:04:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 87
maintainers: ["itcmsgr"]
openGraphImageUrl: "https://opengraph.githubassets.com/9da954e353893314392d08a1f20e0af7d12a30448ed3495551e3799c6bf8e20d/itcmsgr/nftban"
discussionCount: 6
---

# NFTBan

**Linux Intrusion Prevention System & nftables Firewall Manager**

### CI/CD Status

### Security & Supply Chain

---

NFTBan is an open-source Linux Intrusion Prevention System (IPS) and firewall
manager built on nftables, designed to integrate cleanly with modern Linux
security stacks.

All firewall packet decisions — accept, drop, and policy bypass — are enforced
by nftables in the kernel. NFTBan's controlled daemon and synchronization paths
update the kernel sets they own, while kernel-native rules and meters enforce
traffic policy directly. Observe-only and advisory modules produce findings
without modifying packet enforcement. Health and enforcement-status surfaces
derive their authoritative verdict from kernel and validator evidence.

**Start here** · [Install](#quick-install) · [First checks](#quick-start) · [Known limitations](#known-limitations) · [Report a security issue](https://github.com/itcmsgr/nftban/blob/HEAD/SECURITY.md#reporting-security-vulnerabilities)
