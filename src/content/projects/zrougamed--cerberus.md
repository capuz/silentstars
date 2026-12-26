---
repo: "zrougamed/cerberus"
name: "cerberus"
description: "Know what's happening on your network before it becomes a problem: real-time eBPF monitoring"
readmeQualityOk: true
url: "https://github.com/zrougamed/cerberus"
homepage: "https://zrougamed.github.io/cerberus/"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["cncf", "ebpf", "infrastructure-security", "linux-kernel", "network-monitoring", "cilium", "cilium-ebpf", "ids", "network-analysis", "network-security"]
stars: 69
forks: 10
openIssues: 0
closedIssues: 23
watchers: 3
contributors: 6
recentReleases: 3
createdAt: "2025-12-06T18:46:06Z"
lastCommitAt: "2026-12-26T10:27:52Z"
lastReleaseAt: "2026-12-25T22:37:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 58
maintainers: ["mdarguechi", "dependabot[bot]", "zrougamed"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e66f98d04f650977cd269249a56451cde896a66163dba09591506b36b9aa647/zrougamed/cerberus"
---

# Cerberus

**Network Guardian - Real-time Traffic Monitoring & Device Discovery**

Cerberus is a high-performance network monitoring tool built with eBPF (Extended Berkeley Packet Filter) that provides real-time visibility into network traffic, device discovery, and Layer 7 protocol analysis.

## Features

- **Real-time Traffic Capture**: Monitor ARP, TCP, UDP, ICMP, DNS, HTTP, and TLS traffic at the kernel level using eBPF
- **Layer 7 Protocol Inspection**: Deep packet inspection for DNS queries, HTTP requests, and TLS handshakes
- **Device Discovery**: Automatically detect new devices joining your network
- **Traffic Classification**: Identify and classify network protocols with intelligent pattern recognition
- **Vendor Identification**: Full IEEE registry (MA-L, MA-M, MA-S, IAB) built into the binary, so vendors resolve offline
- **Pattern Tracking**: Track unique communication patterns with LRU caching
- **Statistics Dashboard**: Real-time network statistics and device behavior analysis
- **Smart Deduplication**: Only alert on new traffic patterns (first occurrence)
- **Persistent Storage**: Local database for historical data with Redis migration path
- **Terminal console**:…
