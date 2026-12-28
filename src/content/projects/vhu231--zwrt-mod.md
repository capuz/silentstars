---
repo: "vhu231/ZWRT-Mod"
name: "ZWRT-Mod"
description: "ZWRT (ImmortalWrt for ZTE ZX279133/ZX279132) modified version: same-PON-port ONU list, OLT automatic time sync; F7005MV3 / G7615AV5 firmware published in Releases"
originalDescription: "ZWRT (ImmortalWrt for ZTE ZX279133/ZX279132) 修改版：同 PON 口 ONU 列表、OLT 自动校时；F7005MV3 / G7615AV5 固件在 Releases 发布"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/vhu231/ZWRT-Mod"
language: "C"
languages: ["C"]
languagePcts: [62]
stars: 66
forks: 14
openIssues: 3
closedIssues: 4
watchers: 1
contributors: 1626
recentReleases: 10
createdAt: "2026-12-17T21:07:52Z"
lastCommitAt: "2026-12-28T12:13:44Z"
lastReleaseAt: "2026-12-18T23:08:55Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 81
undervaluedScore: 37
maintainers: ["vhu231", "fxfall", "aimiku39"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae7d0b201f55cd730c4982f623b482a9549285021cf93b60972492eca00b0506/vhu231/ZWRT-Mod"
---

# ZWRT-Mod

ZWRT-Mod is an enhanced branch of the `next` branch of upstream [fxfall/ZWRT](https://github.com/fxfall/ZWRT). It focuses on **FTTR master-slave networking** (ZWRT itself acts as a mini OLT for the master optical modem and slave optical modems), **Mesh**, **NPU / Wi-Fi hardware forwarding**, and porting to several models. Firmware is published in this repository's [Releases](https://github.com/vhu231/ZWRT-Mod/releases) and then synced to each model's repository.

- **Original upstream README**: [README.origin.md](https://github.com/vhu231/ZWRT-Mod/blob/HEAD/README.origin.md). Build instructions, supported models, general features, PPU slot allocation, and debug interfaces are all covered there. That file is the original README from upstream `7de14a2cae`. For the latest version, see the [upstream repository](https://github.com/fxfall/ZWRT#readme).
- **Current upstream baseline**: merged upstream `next` at `c8f9570536` (kernel 7.3.10). F7005MV3 has no new version this time, so its firmware is still based on `dcf957a0c4`. Mesh uses upstream zmesh (`zmeshd` / `zmesh-agent` / `luci-app-zmesh`), and our Mesh and FTTR join features are additional changes built on top of it.
