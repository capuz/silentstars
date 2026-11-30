---
repo: "mengxianbo/openwrt-openrung"
name: "openwrt-openrung"
description: "OpenRung for KWRT/OpenWrt x86_64 · Auto-connect"
originalDescription: "KWRT/OpenWrt x86_64 的 OpenRung  · 自动连接"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/mengxianbo/openwrt-openrung"
language: "Shell"
languages: ["Shell"]
languagePcts: [69]
topics: ["open-source", "openwrt", "luci", "networking", "router", "reality", "vpn", "xray-core"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-21T04:14:01Z"
lastCommitAt: "2026-11-30T12:36:25Z"
lastReleaseAt: "2026-11-29T11:07:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 62
maintainers: ["mengxianbo"]
openGraphImageUrl: "https://opengraph.githubassets.com/be2344988194c0351b76a0a3bb61735df6e0bd175b601ff0dfd0a2d3e601f755/mengxianbo/openwrt-openrung"
---

# OpenRung for OpenWrt (x86_64 / ARM64 / ARMv7)

OpenRung CLI and LuCI management packages for OpenWrt-family firmware. They include the existing seven x86_64 firmware packages and newly added ARM64 and ARMv7 IPKs.

> **License:** Code written for this project is released under **GNU GPL-3.0-or-later**. The OpenRung client and third-party components integrated in this project remain subject to their respective upstream licenses and copyright notices. Please also review [LICENSE](https://github.com/mengxianbo/openwrt-openrung/blob/HEAD/LICENSE) and the [OpenRung upstream license](https://github.com/openrung/openrung/blob/main/LICENSE).

## Pinned stable release v1.0.0 and unified installation (auto-detects x86_64 / ARM64 / ARMv7)

**One-line install command (run as root over SSH; pinned to install openrung-x86_64-universal-v1.0.0):**

```sh
wget -O /tmp/openrung-install.sh https://raw.githubusercontent.com/mengxianbo/openwrt-openrung/main/install.sh
chmod 755 /tmp/openrung-install.sh
sh /tmp/openrung-install.sh
```
