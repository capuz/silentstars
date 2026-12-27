---
repo: "defos-ai/cidre"
name: "cidre"
description: "A CLI tool for fetching and managing CIDR IP ranges from RIRs with firewall integration."
readmeQualityOk: true
url: "https://github.com/defos-ai/cidre"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["afrinic", "apnic", "arin", "cidr", "countries-data", "firewall", "lacnic", "ripencc", "ufw", "ufw-firewall"]
stars: 34
forks: 2
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-03-13T09:40:37Z"
lastCommitAt: "2026-12-27T10:36:57Z"
lastReleaseAt: "2025-03-18T20:57:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 54
maintainers: ["actions-user", "alex-defos"]
openGraphImageUrl: "https://opengraph.githubassets.com/fcd0098eec177643f984a15a8991aa1ead16584406bbe65ecb8e2e389ec522b6/defos-ai/cidre"
---

# DEFOS | CIDRE

**CIDRe** is a CLI tool that fetches **daily updated IP allocations** from **Regional Internet Registries (RIRs)**, compiles them into country-based CIDR files, and allows easy **firewall management**. Daily automatic CIDR updates **[in the repository](https://github.com/defos-ai/cidre/blob/main/output/cidr).**

---

## Quick start

### **Install CIDRE**

```bash
pip install cidre-cli
```

### **Pull & merge CIDR ranges**

```bash
cidre cidr pull --merge
```

- Downloads the latest CIDR allocations from RIRs.
- Merges overlapping IP ranges for efficiency.

### **Block specific countries**

```bash
# UFW is better suited for small CIDR inputs
cidre firewall deny ir kp --firewall ufw
```

- Blocks **Iran (IR), and North Korea (KP)** in UFW.
- Requires **ufw** installed (`sudo apt install ufw`).

```bash
# iptables is better suited for large CIDR inputs
cidre firewall deny ru ir kp --firewall iptables
```

- Blocks **Russia (RU), Iran (IR), and North Korea (KP)** in iptables using ipset.
- Requires **ipset and iptables** installed (`sudo apt install ipset iptables`).

---

## Installation

### From PyPI

```bash
pip install cidre-cli
```
