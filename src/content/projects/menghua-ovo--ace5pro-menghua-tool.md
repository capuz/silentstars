---
repo: "Menghua-ovo/ace5pro-menghua-tool"
name: "ace5pro-menghua-tool"
description: "Menghua Tool for Ace 5 Pro: Rust main controller + cvchg.ko, supports constant-voltage charge control, 8A fast charging with screen on, 55W PPS without DTBO modification, stop charging / night slow charging / foreground linkage / protocol mutual exclusion, capacity unlocking, high refresh rate recovery, touch/volume, single switch with built-in lz4kds ZRAM, conflict check and five-page tiered WebUI wallpaper center"
originalDescription: "梦华 Ace 5 Pro 工具箱（Menghua Tool for Ace 5 Pro）：Rust 主控 + cvchg.ko，支持恒压控充、亮屏 8A 快充、免 DTBO 55W PPS、停充/夜间慢充/前台联动/协议互斥、解容、高刷恢复、触控/音量、单开关内置 lz4kds ZRAM、冲突体检与五页分级 WebUI 壁纸中心"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Menghua-ovo/ace5pro-menghua-tool"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [42, 22]
topics: ["charging", "kernelsu", "magisk", "oneplus-ace-5-pro", "touch", "android", "battery", "coloros", "fast-charge", "magisk-module"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-06T08:15:31Z"
lastCommitAt: "2026-12-29T17:40:40Z"
lastReleaseAt: "2026-12-20T05:58:11Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["Menghua-ovo", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d271ffb7371e9e8afac3fbbf4b53414a33c24bd7d0bc87bc8816886be2ba5142/Menghua-ovo/ace5pro-menghua-tool"
---

---

> **Caution**
>
> Only adapted for OnePlus Ace 5 Pro (PKR110); other models are untested. Low-level parameter tuning carries risk. Before operating, back up your data and the original factory partition images. **Never re-lock the bootloader after flashing a modified DTBO** (AVB hash verification failure will brick the device directly). To restore the factory state, first flash back the official DTBO / system package, and only then consider re-locking.

> **Warning**
>
> Conflicts with battery/charging modules such as byby and the upstream `op13-cvchg` module (the kernel module's internal name is also `cvchg`). Choose one and do not enable both at the same time. `service.sh` will log a warning if `/data/adb/modules/cvchg` is detected alongside it.
