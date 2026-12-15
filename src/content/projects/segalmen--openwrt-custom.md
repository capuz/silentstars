---
repo: "Segalmen/openwrt-custom"
name: "openwrt-custom"
description: "Custom SQM scripts and LuCI extensions for OpenWrt"
readmeQualityOk: true
url: "https://github.com/Segalmen/openwrt-custom"
language: "JavaScript"
languages: ["JavaScript", "Shell"]
languagePcts: [43, 31]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 4
createdAt: "2025-12-16T15:15:08Z"
lastCommitAt: "2026-12-15T23:42:21Z"
lastReleaseAt: "2026-09-30T04:47:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 68
maintainers: ["Segalmen"]
openGraphImageUrl: "https://opengraph.githubassets.com/244c61dfb8e3d128fb5f8e04317691a7f5d2990e12ba17c66a4f3794cfffc950/Segalmen/openwrt-custom"
---

# DSCP Policies for SQM – OpenWrt

Custom SQM setup for OpenWrt using **CAKE**, **DSCP**, and **nftables**,
designed to improve latency-sensitive traffic prioritization.

Works for VoIP, video conferencing, remote desktop, consoles, streaming — any
real-time application that benefits from low and stable latency.

This project provides:

- A custom SQM script (`Seg_Layer_Cake.qos`)
- nftables-based DSCP marking (IPv4 / IPv6)
- Traffic classification with priority rules and bulk downgrade
- Download classification through kernel `ctinfo` DSCP restore
- Automated installer with dependency handling
- Optional size tiers on priority traffic and network-wide service classes
  (DNS, SSH, video conferencing, live broadcasting, SIP and Wi-Fi calling)
- LuCI tabs under **Network → SQM QoS**: SQM, Connections, Server Rules,
  Server History, Captures, Lag Simulator
- One-click conntrack flush button for the priority devices
- Server Rules: block remote server ranges, or name them as labels
- Packet captures (tcpdump) from LuCI, downloaded through the web interface
- Lag Simulator: added latency, jitter and loss per device (netem)
- Diagnostic tool to validate the full DSCP / SQM / CAKE…
