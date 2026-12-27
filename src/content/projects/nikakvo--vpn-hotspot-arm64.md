---
repo: "nikakvo/vpn-hotspot-arm64"
name: "vpn-hotspot-arm64"
description: "Root module (arm64): routes hotspot / USB / Bluetooth tethering clients through the phone's VPN — WireGuard, v2rayNG and other VPN apps — with kill switch, dead-tunnel detection and a WebUI. Part of a set with DNSCrypt Proxy Arm64 and ipset-arm64. SukiSU / KernelSU / Magisk."
readmeQualityOk: true
url: "https://github.com/nikakvo/vpn-hotspot-arm64"
language: "HTML"
languages: ["HTML", "Shell"]
languagePcts: [52, 43]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-25T18:47:25Z"
lastCommitAt: "2026-12-27T15:42:14Z"
lastReleaseAt: "2026-12-27T15:42:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 27
maintainers: ["nikakvo"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe595b5ba605acf44eb738dad23178806ddf6348dfc1badc0b92fe493fca30ba/nikakvo/vpn-hotspot-arm64"
---

# VPN Hotspot - arm64

Your phone's VPN for the devices on your hotspot. Android's VPN protects only the apps on the phone; a laptop on your hotspot goes straight out through your mobile or Wi-Fi connection and shows your real address. This module sends everything those devices do **through the phone's VPN**, with a **kill switch**: no VPN, no internet for them - never your connection directly.

---

## Features

- **WG Shield** - the kernel WireGuard module of this set: its tunnel is used whenever it is up, and devices go direct when you turn it off or pause it
- **Any VPN app** - detected from Android's own VPN rules, whether the app covers everything (WireGuard kernel backend) or leaves itself out (v2rayNG, Proton VPN, OpenVPN and other `VpnService` apps); `tun0`, `wg-*` - followed automatically, including server switches
- **Any tethering** - Wi-Fi hotspot, USB, Bluetooth, several at once
- **Kill switch** - VPN down → devices get no internet, rejected at once (no hanging); on by default
- **Dead tunnel detection** - a VPN that is "connected" but no longer answers counts as down
- **No leak window** - while rules change, devices are blocked; a new hotspot is blocked from the…
