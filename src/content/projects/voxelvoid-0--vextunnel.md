---
repo: "VoxelVoid-0/vextunnel"
name: "vextunnel"
description: "High-performance VLESS & SSH tunnel server in Go — VLESS-TCP/WS/UDP, SSH-WS/WSS, Full-Cone UDPGW, Strict-CSP Web Admin Panel, Live Telemetry, Quotas & Sub Portal."
readmeQualityOk: true
url: "https://github.com/VoxelVoid-0/vextunnel"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["bbr", "fail2ban", "golang", "linux", "payload", "proxy", "ssh", "ssh-tunnel", "tunnel", "udpgw"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-27T22:43:35Z"
lastCommitAt: "2026-12-29T22:48:40Z"
lastReleaseAt: "2026-11-03T00:11:41Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 55
maintainers: ["VoxelVoid-0"]
openGraphImageUrl: "https://opengraph.githubassets.com/93d418e39aad12fedbc07ddb1d56ea4b5853b921786ac3c41d85e509d12e8a09/VoxelVoid-0/vextunnel"
---

# VexTunnel v2

**Single-binary, non-root, Pure-Go SSH-over-WebSocket & Native VLESS VPN core with exact TCP+UDP hard-cap accounting, embedded Full-Cone NAT UDPGW, embedded Web Admin Panel, and Zero-Trust smart subscription portal.**

VexTunnel v2 replaces fragile OS-user, `iptables`, and multi-stack Xray/Nginx/Node setups with a single static `CGO_ENABLED=0` Go binary (`~4–5 MB` idle RAM, `linux/amd64` & `linux/arm64`). VPN clients live strictly in SQLite, SSH and VLESS share unified atomic bandwidth accounting and hard caps, and the 24/7 daemon runs unprivileged with zero `os/exec` calls.

---
