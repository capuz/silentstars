---
repo: "sumuen/qwrt-ps5-jailbreak"
name: "qwrt-ps5-jailbreak"
description: "QWRT / OpenWrt all-in-one PS5 anti-update + offline transparent jailbreak hosting LuCI plugin (Chinese by default, switchable to English; ElNino 14.00–14.42 + Relapse ≤13.60 + Payload Manager v0.6.6)"
originalDescription: "QWRT / OpenWrt 一体化 PS5 防更新 + 离线透明越狱托管 LuCI 插件（默认中文，支持切换英文；ElNino 14.00–14.42 + Relapse ≤13.60 + Payload Manager v0.6.6）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sumuen/qwrt-ps5-jailbreak"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
topics: ["luci", "openwrt", "ps5", "ps5-jailbreak", "qwrt"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-12-26T18:07:04Z"
lastCommitAt: "2026-12-28T07:38:40Z"
lastReleaseAt: "2026-12-28T07:54:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 41
maintainers: ["sumuen"]
openGraphImageUrl: "https://opengraph.githubassets.com/d82310f63a7a27dbe31a3daf5ce2351dd2b2c5f775d6befe2b2ce69641c3b207/sumuen/qwrt-ps5-jailbreak"
---

# QWRT PS5 Jailbreak

**Simplified Chinese** | [English](https://github.com/sumuen/qwrt-ps5-jailbreak/blob/HEAD/README_EN.md)

An all-in-one plugin for **QWRT / OpenWrt (`fw4`)** routers that provides **PS5 anti-update + offline transparent jailbreak**. It runs on the router, so the PS5 can be jailbroken even when your computer is powered off.

## Router Requirements and Tested Environment

- **Firewall and firmware requirements**: Must use **`firewall4` (`fw4` / `nftables`)**, i.e., modern `fw4` firmware such as OpenWrt `22.03+` / QWRT / ImmortalWrt / iStoreOS. **Not supported** on non-OpenWrt firmware such as Asuswrt-Merlin / Padavan, nor on firmware that only includes the legacy `firewall3` (`iptables`). Zero Python, zero Docker, universal across all architectures (ARM / x86 / MIPS).
- **Tested hardware**:
  - Router: JDCloud BE6500 (`JDCloud BE6500`, Qualcomm `ipq53xx` / `aarch64_cortex-a53`), firmware **QWRT `25.12.2`** (`R26.10.3 / QSDK 12.5`, Linux `5.4.213`, `fw4`)
  - PS5: Japanese PS5 Slim **FW `13.60`** and Japanese region-locked PS5 **FW `14.00.00.39`**
- **Space requirements**: The standard package is about `5.8 MB` (at least `≥ 10 MB` free in `/overlay` recommended).
