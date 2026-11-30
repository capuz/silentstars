---
repo: "pabragin/xiaomi-be5000-openwrt"
name: "xiaomi-be5000-openwrt"
description: "OpenWrt on Xiaomi BE5000 (Airoha AN7563): SSH install, UART unbrick, bootloader with Winbond W25N01KV support"
readmeQualityOk: true
url: "https://github.com/pabragin/xiaomi-be5000-openwrt"
language: "Shell"
languages: ["Shell", "Python"]
languagePcts: [72, 26]
stars: 36
forks: 1
openIssues: 1
closedIssues: 13
watchers: 6
contributors: 1
recentReleases: 10
createdAt: "2026-10-14T20:23:20Z"
lastCommitAt: "2026-11-30T12:38:02Z"
lastReleaseAt: "2026-11-24T14:48:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 87
undervaluedScore: 43
maintainers: ["pabragin"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e194e9844560564f3e8f227a975ccd9387b3a1997770ed03d52bb2a76fbb472/pabragin/xiaomi-be5000-openwrt"
fundingLinks: ["GITHUB:https://github.com/pabragin"]
---

# OpenWrt on Xiaomi BE5000 (Airoha AN7563)

**English** · [Русский](https://github.com/pabragin/xiaomi-be5000-openwrt/blob/HEAD/README.ru.md)

> **Important**
>
> **TL;DR.** This repository shows how to install OpenWrt on the Xiaomi BE5000 with only root SSH access, and how to recover the router over UART if the bootloader is broken.
> - **Three steps:** one command on the computer, one file upload in the browser, Wi-Fi setup. The installer checks the flash chip first: the bootloader here knows 57 NAND chips, including the **Winbond W25N01KV** that the xinyooo and X-WRT bootloaders crash on (`PANIC at PC : 0x810017a9`).
> - **Wi-Fi speed:** 1897 Mbit/s download and 1778 Mbit/s upload through the BE5000 (OpenSpeedTest, a 2x2 160 MHz MacBook to a wired PC).
> - **Two images:** a plain one and one with VPN (AmneziaWG 3.1, Xray from the Amnezia fork, zapret, DNS over HTTPS, policy routing, all with LuCI). Through a VPN on the router itself, faster with the NPU off: AmneziaWG 251 Mbit/s download and 236 Mbit/s upload (212 and 178 with the NPU on), Xray (VLESS + Reality + xhttp) 137 and 117 Mbit/s (121 and 119).
