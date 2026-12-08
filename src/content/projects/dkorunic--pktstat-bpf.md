---
repo: "dkorunic/pktstat-bpf"
name: "pktstat-bpf"
description: "eBPF-based Ethernet traffic monitor using TC, XDP, kprobes and cgroups"
readmeQualityOk: true
url: "https://github.com/dkorunic/pktstat-bpf"
language: "C"
languages: ["C"]
languagePcts: [96]
topics: ["linux", "networking", "packet-capture", "terminal", "tcpdump", "xdp", "bpf", "ebpf", "observability", "cgroups-v2"]
stars: 155
forks: 8
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2024-03-24T23:16:25Z"
lastCommitAt: "2026-12-08T13:46:51Z"
lastReleaseAt: "2025-02-11T13:27:10Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 28
maintainers: ["dkorunic"]
openGraphImageUrl: "https://opengraph.githubassets.com/7591784cb6db85dc807c055723d89fcdec2f58968b950d18127e7c78be253068/dkorunic/pktstat-bpf"
---

# pktstat-bpf

## About

pktstat-bpf is a lightweight replacement for the ncurses/libpcap-based [pktstat](https://github.com/dleonard0/pktstat), powered by Linux eBPF ([extended Berkeley Packet Filter](https://prototype-kernel.readthedocs.io/en/latest/bpf/)). It can gather packet statistics even under **very high traffic volumes** — typically several million packets per second on an average server. In high-volume scenarios such as DoS attacks, traditional packet capture solutions often become unreliable due to packet loss; eBPF-based capture is a more robust alternative.

At the end of execution, the program displays per-IP and per-protocol statistics — including L7 protocol identification for HTTP, TLS, QUIC, SSH, RDP, PostgreSQL, MQTT, WireGuard, and Memcached — sorted by per-connection bitrate, packet count, and (source IP:port, destination IP:port) tuples.
