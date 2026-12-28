---
repo: "xnderv/nouveau-fix"
name: "nouveau-fix"
description: "Experimental Nouveau driver for NVIDIA Fermi on Linux. Automatic GPU core and memory reclocking with DDR3 and GDDR5 script generation from the card’s VBIOS. GeForce and Quadro hardware testers wanted."
readmeQualityOk: true
url: "https://github.com/xnderv/nouveau-fix"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [48, 39]
topics: ["fermi", "linux-kernel", "nouveau", "reclocking", "gf114", "linux", "nvidia", "geforce", "gf108", "legacy-gpu"]
stars: 16
forks: 0
openIssues: 10
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2026-10-19T20:11:47Z"
lastCommitAt: "2026-12-28T12:12:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 30
maintainers: ["xnderv"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b6c224616385bf9c793b9f8e9841f8f321a1a7eb382e3dbdc21bab5a1d496fc/xnderv/nouveau-fix"
---

# Automatic reclocking for NVIDIA Fermi on Linux

Nouveau can leave a Fermi GeForce, Quadro or NVS at its boot clocks. These experimental patches
raise GPU and memory clocks under load and lower them at idle. The driver builds DDR3
and GDDR5 switching sequences from the card’s VBIOS and live registers.

**[Test reclocking](https://github.com/xnderv/nouveau-fix/blob/HEAD/docs/TESTING-core.md)** · **[Troubleshoot artifacts](https://github.com/xnderv/nouveau-fix/blob/HEAD/vram-recovery/)** · **[Review the code](https://github.com/xnderv/nouveau-fix/blob/HEAD/docs/README.md)** · **[Hardware results](https://github.com/xnderv/nouveau-fix/blob/HEAD/docs/fermi-results.md)** · **[Upstream submissions](https://github.com/xnderv/nouveau-fix/blob/HEAD/docs/upstream/README.md)**

## [VRAM Recovery](https://github.com/xnderv/nouveau-fix/blob/HEAD/vram-recovery/)

**Colored blocks in GRUB or a black screen when Linux starts?**
[Start with three checks](https://github.com/xnderv/nouveau-fix/blob/HEAD/vram-recovery/) before installing any driver.
Compare the screen, try a one-time text boot and identify the card.
