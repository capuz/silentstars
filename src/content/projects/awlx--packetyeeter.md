---
repo: "awlx/packetyeeter"
name: "packetyeeter"
description: "PacketYeeter: eBPF-based DDoS protection and traffic filtering for Linux (XDP + TC)"
readmeQualityOk: true
url: "https://github.com/awlx/packetyeeter"
language: "Go"
languages: ["Go"]
languagePcts: [79]
stars: 22
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-07-02T09:24:18Z"
lastCommitAt: "2026-12-28T12:15:28Z"
lastReleaseAt: "2026-08-09T08:02:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 45
maintainers: ["awlx", "Tumult1337", "fjaeckel"]
openGraphImageUrl: "https://opengraph.githubassets.com/7683bea6e6d27e1da4119278c7b1caf73d7af613fce89e8a0624d820944a1660/awlx/packetyeeter"
---

# PacketYeeter

PacketYeeter is a high-performance, eBPF-based DDoS protection and traffic filtering tool written in Go. It leverages the Linux Kernel's XDP (Express Data Path) and TC (Traffic Control) subsystems to inspect, classify, and drop malicious traffic at line rate.

## Key Features

1.  **SYN Flood Detection & Mitigation (Layer 4)**
    *   **Detection**: Uses eBPF TC (Ingress/Egress) to track TCP handshake states. Pending entries are cleared when a matching ACK arrives; entries still incomplete after 3 seconds are consumed once and reported as per-source aggregates. Aggregate reports contribute detection evidence but are excluded from per-connection timing, baseline, clock-skew, and entropy training.
    *   **Mitigation**: Incomplete-handshake signals are streamed to the analyzer, which applies the `-ddos-min-incomplete` threshold and returns a block decision over gRPC — blocking is analyzer-driven, not an automatic kernel-space decision.
    *   **Enforcement**: XDP drops packets from IPs the collector has been told to block, before they reach the OS network stack.
