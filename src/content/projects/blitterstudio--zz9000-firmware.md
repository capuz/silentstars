---
repo: "BlitterStudio/zz9000-firmware"
name: "zz9000-firmware"
description: "ZYNQ FPGA and ZZ9000OS ARM firmware for the ZZ9000 graphics/coprocessor card (BlitterStudio fork)"
readmeQualityOk: true
url: "https://github.com/BlitterStudio/zz9000-firmware"
language: "C"
languages: ["C"]
languagePcts: [82]
stars: 30
forks: 6
openIssues: 8
closedIssues: 95
watchers: 3
contributors: 13
recentReleases: 2
createdAt: "2026-04-20T19:41:37Z"
lastCommitAt: "2026-12-28T13:41:15Z"
lastReleaseAt: "2026-10-27T00:03:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 51
maintainers: ["midwan", "zz9000-toolchain-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d6d6e5af8c23d7beb68b0fbe371e1067b65c4248bdeecdd3e5b47fdffb17ee2/BlitterStudio/zz9000-firmware"
fundingLinks: ["GITHUB:https://github.com/midwan", "KO_FI:https://ko-fi.com/midwan"]
discussionCount: 2
---

# ZZ9000 firmware

ZZ9000 Firmware is the FPGA logic and bare-metal ARM software for the MNT
ZZ9000 Zorro II/III graphics and coprocessor card. It builds the boot image
for the Zynq-7020 and implements the card's Zorro interface, graphics output,
native-video capture, and firmware-side services.

Use matching Amiga-side drivers and tools from
[BlitterStudio/zz9000-drivers](https://github.com/BlitterStudio/zz9000-drivers).
The [`sdk/`](https://github.com/BlitterStudio/zz9000-firmware/blob/HEAD/sdk/) directory contains the SDK, its API documentation, client
sources, and host tests.
