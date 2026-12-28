---
repo: "Sply-Dev/openwrt-archer-ax23-v2"
name: "openwrt-archer-ax23-v2"
description: "OpenWrt port and hardware documentation for TP-Link Archer AX23 v2 (IPQ5018 + RTL8367SC)"
readmeQualityOk: true
url: "https://github.com/Sply-Dev/openwrt-archer-ax23-v2"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["dts", "embedded-linux", "ipq5018", "openwrt", "qualcommax", "tplink", "archer-ax23-v2", "rtl8367d"]
stars: 10
forks: 3
openIssues: 2
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-10-25T00:16:13Z"
lastCommitAt: "2026-12-28T13:50:48Z"
lastReleaseAt: "2026-11-30T14:32:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 82
undervaluedScore: 50
maintainers: ["Sply-Dev", "john35413", "iwtga"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1432701249/9ec882fb-5853-41d8-b20f-72b045e86184"
fundingLinks: ["GITHUB:https://github.com/Sply-Dev"]
discussionCount: 0
---

# TP-Link Archer AX23 v2 - OpenWrt port (work in progress)

This repository tracks an in-progress OpenWrt port for the **TP-Link Archer AX23 v2**
(hardware version `v2.0`, Qualcomm IPQ5018 / 256MB RAM - not to be confused with the
AX23 v1, which is MediaTek MT7621-based and already officially supported by OpenWrt).

> **Status (2026-12-05): `v0.7-4` + PR #7 (Mixed-Control) merged on `main`; `v0.8-beta` wired NSS published as pre-release.**
> The non-NSS `main` branch runs persistently from NAND flash on a retail Archer AX23 v2
> (and `v0.7-4` was also tested via TFTP RAM-boot on an Archer AX21 v5 under the same FCC ID `2BH7FAX53`)
> with LuCI, SSH, Ethernet (2.5 Gbps HSGMII trunk to the RTL8367S / RTL8367S-VB switch),
> dual-radio Wi-Fi 6 (`IPQ5018` 2.4 GHz + `QCN6122` 5 GHz), front panel LEDs
> (kernel `kmod-ledtrig-network` for `lan1`-`lan4` via patch `0025`, dynamic Wi-Fi
> LEDs via `ax23-radio`, and event-driven 3-state WAN status via patch `0023`),
> unified DT-based QCN6122 IRQ pinning, native A/B `sysupgrade` via LuCI, and the PR #7
> `ath11k` TX publication ordering fix (`0026`) and `tx_resource_stats` diagnostics (`0027`).
