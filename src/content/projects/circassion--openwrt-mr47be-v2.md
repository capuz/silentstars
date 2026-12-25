---
repo: "circassion/openwrt-mr47be-v2"
name: "openwrt-mr47be-v2"
description: "Mercusys MR47BE V2 OpenWrt project"
readmeQualityOk: true
url: "https://github.com/circassion/openwrt-mr47be-v2"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-08-21T19:54:10Z"
lastCommitAt: "2026-12-25T03:56:19Z"
lastReleaseAt: "2026-12-25T03:30:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 41
maintainers: ["circassion", "web-flow"]
openGraphImageUrl: "https://opengraph.githubassets.com/46be0ce66ad78dcaf77084df030c3b60b02e5ffac7e1a3940b70d2add66ce146/circassion/openwrt-mr47be-v2"
---

# MERCUSYS MR47BE V2 BE9300 Tri-Band Wi-Fi 7 Router. OpenWrt (Snapshots) 7.3.11

**OpenWrt master port for the Mercusys MR47BE V2 (Qualcomm IPQ5332 · Wi-Fi 7)**

> **Status:** 🟢 Verified on hardware — WAN, LAN1–LAN3 and the Wi-Fi 5/6 GHz
> radios are up, and the QCA8084 PHY is confirmed in switch mode
> (`mdio … qca 0xc90f030` → `0x00000010`).
> Switching the WAN protocol (DHCP ↔ PPPoE) in LuCI applies without a reboot
> since **v105**. Keep the UART/U-Boot recovery procedure at hand before flashing.

---
        MERCUSYS MR47BE V2 (2.4 GHz - 5GHz - 6GHz Wi-Fi 7). OpenWrt (snapshots)

| Band | SSID | Channel | Channel width | State |
|---|---|---|---|---|
| 2.4 GHz | `MercuWRT_2G` | 5 | 40 MHz |  disabled, no key | 
| 5 GHz | `MercuWRT_5G` | 48 | 80 MHz |  ( disabled, no key | 
| 6 GHz | `MercuWRT_6G` | 49 | 160 MHz |  disabled, no key |
| 5/6 GHz | `MercuWRT` | 48*49 | 160-320 MHz |  on, key :12345678 |

The radios are defined but **disabled**, exactly like stock OpenWrt. Open
**Network → Wireless**, enable the band, choose WPA3-SAE and set your own key.
The image ships **no preset Wi-Fi password** and no fixed key in the source.

🎯  Current Status
