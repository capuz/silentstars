---
repo: "blackmallangcow/buntos-TB375FC"
name: "buntos-TB375FC"
description: "buntOS on the Lenovo Xiaoxin Pad Pro 12.7 (TB375FC): mainline Linux 7.2, Debian and the buntOS desktop on a MediaTek MT6897 tablet"
readmeQualityOk: true
url: "https://github.com/blackmallangcow/buntos-TB375FC"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["arm64", "debian", "lenovo", "linux", "mediatek", "mt6897", "rust", "tablet", "wayland", "buntos"]
stars: 13
forks: 5
openIssues: 5
closedIssues: 3
watchers: 3
contributors: 5
recentReleases: 2
createdAt: "2026-11-16T12:13:10Z"
lastCommitAt: "2026-12-14T18:53:22Z"
lastReleaseAt: "2026-12-11T15:38:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 84
undervaluedScore: 47
maintainers: ["wlzerd"]
openGraphImageUrl: "https://opengraph.githubassets.com/9bea30fa78d2047094ef9febfdca438e23f889b04e8addfb31e57cfb006fa0a7/blackmallangcow/buntos-TB375FC"
discussionCount: 3
---

# buntOS on the Lenovo Xiaoxin Pad Pro 12.7 (TB375FC)

buntOS is an open desktop OS built on Debian, mainline Linux and its own Rust/Smithay Wayland compositor. Its core feature is a control layer that lets AI agents use apps the way a person does. This repository is the first device of its tablet line. It ports mainline Linux 7.2 to the **Lenovo Xiaoxin Pad Pro 12.7 (2025, TB375FC)**, a MediaTek Dimensity 8300 (MT6897) tablet, and runs the buntOS desktop on top.

Everything that runs on the main CPU is open source. Firmware is the only exception. It is not distributed here; you extract it from your own device.

> **Warning**
>
> This is a work in progress, not a release.
> - There is no installer. Putting it on a tablet means unlocking the bootloader with community tools, repartitioning the internal storage and flashing by hand. A mistake can brick the device.
> - The build is based on a Debian forky (testing) snapshot and has no security support.
> - Most of the documentation is in Korean.

*The buntOS desktop on the tablet's 2944×1840 panel, with the UI in Korean. Both screenshots were taken on the device.*
