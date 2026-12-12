---
repo: "marlander111/ptp-analyzer"
name: "ptp-analyzer"
description: "Tool providing complex reports with analysis of PTPv2 over Ethernet signal from pcap files"
readmeQualityOk: true
url: "https://github.com/marlander111/ptp-analyzer"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["pcap", "ptp", "scapy"]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2022-04-07T23:57:45Z"
lastCommitAt: "2026-12-12T21:25:48Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 67
maintainers: ["claude", "marlander111"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f69573570d8a7ab2eb7beba40359916410ebe6c1f17c1a19e22b8c201a1301d/marlander111/ptp-analyzer"
---

# PTP Analyzer

Offline diagnostics of PTP (IEEE 1588v2) synchronisation from packet captures. You give it a pcap taken
with `tcpdump` on a slave or on a switch mirror port; it tells you whether the PTP traffic is healthy and,
when it is not, **where, when and for how long** something went wrong: at the time source, in the network,
or on the slave itself (for example a slave whose CPU is starved by non-real-time applications).

> **Status (December 2026).** The tool is being rewritten as **v2**: own PTP decoder, no runtime
> dependencies, Linux and Windows, episode detection and fault-location hypotheses. Until v2 reaches
> feature parity, the **v1 application in this repository remains the one to use** and keeps working
> exactly as before. Progress is tracked by the milestones below; CI runs on every change.

## Contents

- [Using v1 today](#using-v1-today)
- [Known limitations of v1](#known-limitations-of-v1)
- [v2: what is coming](#v2-what-is-coming)
- [Development](#development)
- [Test corpus](#test-corpus)
- [Repository layout](#repository-layout)
- [License and credits](#license-and-credits)
