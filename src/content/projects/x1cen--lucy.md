---
repo: "x1cen/lucy"
name: "lucy"
description: "A high-performance bidirectional packet-level proxy that tunnels traffic over KCP using raw TCP packets. Built for maximum throughput with encrypted transport, SOCKS5 proxy support, and port forwarding."
readmeQualityOk: true
url: "https://github.com/x1cen/lucy"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["bypass-firewall", "golang", "network", "tcp", "kcp", "socks5", "tunnel"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-08T10:48:24Z"
lastCommitAt: "2026-12-14T09:45:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 25
maintainers: ["x1cen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad3242832aac0577eac472a6661ef16ec717648dd63040ddeae5f08251afce89/x1cen/lucy"
---

# lucy

A high-performance bidirectional packet-level proxy written in pure Rust that tunnels traffic over KCP inside stateful crafted raw TCP packets. Built for maximum throughput and reliability with AEAD encryption, priority-aware multiplexing, fault-tolerant multi-stream bonding, full SOCKS5 (TCP + UDP), port forwarding, and stealth routing.

## How It Works

`lucy` operates at the packet level on Linux using native **`AF_PACKET` (`SOCK_RAW`) + kernel BPF** (zero `libpcap` C dependencies) to craft stateful TCP/IPv4/IPv6 packets carrying AEAD-authenticated KCP payloads. A real 3-way TCP handshake (`SYN` -> `SYN+ACK` -> `ACK`) with `WindowScale = 8`, payload-accurate monotonic sequence numbers, and RFC 7323 timestamps ensures clean passage through strict stateful NAT and conntrack firewalls.
