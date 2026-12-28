---
repo: "da-ai-xian-zun/tb520fu-linux"
name: "tb520fu-linux"
description: "Mainline Linux dual boot for the Lenovo Yoga Pad Pro 12.7 (TB520FU, SM8650)"
originalDescription: "Mainline Linux dual boot for the Lenovo Yoga Pad Pro 12.7 (TB520FU, SM8650)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/da-ai-xian-zun/tb520fu-linux"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["arm64", "device-tree", "lenovo", "linux-kernel", "mainline-linux", "niri", "rust", "sm8650", "snapdragon", "u-boot"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-18T15:38:15Z"
lastCommitAt: "2026-12-28T16:15:20Z"
lastReleaseAt: "2026-12-28T15:58:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 16
maintainers: ["da-ai-xian-zun"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ac6d91381de66e297170079c783b87c86393b74839e131d90752df5d0aa399f/da-ai-xian-zun/tb520fu-linux"
---

[English](https://github.com/da-ai-xian-zun/tb520fu-linux/blob/HEAD/README.en.md)

# tb520fu-linux

Run mainline Linux on the Lenovo Yoga Pad Pro 12.7 (TB520FU, Snapdragon 8 Gen 3), coexisting with the stock Android dual-boot system.

*Mainline Linux for the Lenovo Yoga Pad Pro 12.7 (TB520FU, Snapdragon 8 Gen 3), dual-booting with stock Android. [English documentation](https://github.com/da-ai-xian-zun/tb520fu-linux/blob/HEAD/README.en.md) is available.*

At boot, a U-Boot menu lets you choose between Linux and Android. The Linux side supports Arch Linux (`aarch64`) and Debian 13, paired with the Niri desktop. The shell, on-screen keyboard, and system settings are written in Rust.

If you don't need this repository's custom Rust/Vulkan desktop components and Android container adaptation, and only want a clean, stock Debian that adds no extra custom code beyond the necessary board drivers and hardware protections, see the companion repository **[tb520fu-debian](https://github.com/da-ai-xian-zun/tb520fu-debian)**.
