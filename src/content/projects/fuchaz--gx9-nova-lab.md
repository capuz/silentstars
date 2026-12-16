---
repo: "FuchaZ/gx9-nova-lab"
name: "gx9-nova-lab"
description: "Panasonic Lumix DC-GX9 (FW 1.5) firmware research, boot/rollback chain, and NOVA GX9 card payload (nova-gx9 v12.0 base + LUT float) — Chinese docs"
originalDescription: "Panasonic Lumix DC-GX9 (FW 1.5) firmware research, boot/rollback chain, and NOVA GX9 card payload (nova-gx9 v12.0 base + LUT float) — Chinese docs"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FuchaZ/gx9-nova-lab"
language: "Python"
languages: ["Python", "C"]
languagePcts: [58, 36]
stars: 15
forks: 2
openIssues: 3
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-08T03:22:44Z"
lastCommitAt: "2026-12-16T02:09:49Z"
lastReleaseAt: "2026-12-15T18:30:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 36
maintainers: ["FuchaZ"]
openGraphImageUrl: "https://opengraph.githubassets.com/1a0cc78c1f5ba7bf18a184707e2f12159fc0a634544b2e848ac7548c90395c3c/FuchaZ/gx9-nova-lab"
---

# gx9-nova-lab

---

**gx9-nova-lab is the NOVA card payload project for Panasonic Lumix DC-GX9 / GX7 Mark III (`MC282`, official firmware 1.5).**
It adds this project's **LUT float window v2** to the `nova-gx9` v12.0 (NOVA GX9) base in [`xwx-maker/nova`](https://github.com/xwx-maker/nova), and provides a complete set of documentation covering installation, usage, source builds, and reverse-engineering research.

It lives on the SD card: insert the card and power on, and the camera loads NOVA GX9 into RAM. This brings film simulation, real-time 3D LUT, a 3:2 minimal viewfinder HUD, a zero-stretch M43 watermark, and the LUT float window. **Remove the card (or hold `DISP` for 1 second while powering on), and the camera is fully stock.**
