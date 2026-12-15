---
repo: "wangjunbo0625/oes-a311d-hwaccel"
name: "oes-a311d-hwaccel"
description: "Amlogic A311D/S922X (OES) hardware acceleration for fnOS on Linux 6.18 — VPU decode/encode, Wave420L HEVC, NPU inference, GPU panel"
originalDescription: "Amlogic A311D/S922X (OES) hardware acceleration for fnOS on Linux 6.18 — VPU decode/encode, Wave420L HEVC, NPU inference, GPU panel"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wangjunbo0625/oes-a311d-hwaccel"
language: "C"
languages: ["C", "Shell"]
languagePcts: [63, 22]
topics: ["a311d", "aarch64", "amlogic", "fnos", "hardware-acceleration", "hevc", "linux-kernel", "nas", "npu", "s922x"]
stars: 44
forks: 12
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 7
createdAt: "2026-12-04T09:24:16Z"
lastCommitAt: "2026-12-15T15:05:08Z"
lastReleaseAt: "2026-12-15T06:16:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 35
maintainers: ["wangjunbo0625"]
openGraphImageUrl: "https://opengraph.githubassets.com/f272f9f957e8db3bcf8d2fa7c5c46700287f199243ab5caddc18ae758d2bae4f/wangjunbo0625/oes-a311d-hwaccel"
---

# oes-a311d-hwaccel

Enables hardware video codec and NPU on the A311D under fnOS. VPU encode/decode, NPU inference, and GPU compute are all native aarch64 implementations and do not use the vendor's closed-source userspace.

The repository contains the source and approach. The [Releases](https://github.com/wangjunbo0625/oes-a311d-hwaccel/releases/latest) page has prebuilt fpk packages. Select "Manual install" in the App Center to install. Targets fnOS 1.2.x (Debian 12 base, kernel 6.18.18 c1151 / c1191 / c1278). The OES Plus, which uses the S922X, has no NPU, and the framework skips that part automatically.

Current version: v6.3.7 (2026-12-15). "Check for updates" in the app reads the release list linked above.
