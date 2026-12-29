---
repo: "AliLostInTheDark/openwrt-galachip"
name: "openwrt-galachip"
description: "OpenWrt (Linux 6.18) with open-source GPON/EPON, userspace OMCI and hardware offload for the TP-Link XZ000-G7 (GalaChip GC1601)"
readmeQualityOk: true
url: "https://github.com/AliLostInTheDark/openwrt-galachip"
language: "C"
languages: ["C", "Makefile"]
languagePcts: [61, 21]
topics: ["tp-link", "gc1601a", "openwrt-galachip", "galachip", "xpon"]
stars: 19
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1571
recentReleases: 2
createdAt: "2026-10-12T20:25:34Z"
lastCommitAt: "2026-12-29T11:24:00Z"
lastReleaseAt: "2026-11-23T16:29:17Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 98
undervaluedScore: 53
maintainers: ["AliLostInTheDark", "ChungosMaximus", "tribhoon"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ea597b01f5b02f11c3a00cf3d706b5a3dd290001987c99ba26c442aa25949bb/AliLostInTheDark/openwrt-galachip"
fundingLinks: ["CUSTOM:https://openwrt.org/donate"]
---

# OpenWrt for the TP-Link XZ000-G7 GPON/EPON ONU (GalaChip GC1601)

Open-source OpenWrt firmware with Linux 6.18 for the **TP-Link XZ000-G7**
GPON/EPON SFU ONU, built on the GalaChip GC1601 (GC1601A) SoC (Faraday
FA626TE, ARMv5TE). It replaces the vendor firmware and adds GPON and EPON
with a userspace OMCI daemon, hardware switch offload between the Ethernet
port and the PON at line rate, and a LuCI interface with a PON status page.
It has been tested on GPON with Nokia ISAM OLTs (Airtel Fiber, JioFiber)
and Huawei and ZTE OLTs (Airtel Fiber).

The device is an ONU bridge. Use a separate router for PPPoE/IPoE, NAT, DHCP
and firewalling. OLT provisioning and authentication requirements vary by ISP.

## Supported hardware

| | TP-Link XZ000-G7 |
| --- | --- |
| SoC | GalaChip GC1601 (GC1601A), Faraday FA626TE, ARMv5TE |
| Hardware revision | v1.0 (4 MiB: US1, EU1, IN, BR) and v1.20 (8 MiB: BR, TR — experimental image `tplink_xz000-g7-8m`, not booted on the hardware yet) |
| Memory | 32 MiB RAM, 4 MiB or 8 MiB SPI NOR |
| Network | One Gigabit Ethernet port, GPON and EPON optical interface |
