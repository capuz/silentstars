---
repo: "Yangcheng811/ThinkBook-16p-2025-G6-ADR-Hackintosh"
name: "ThinkBook-16p-2025-G6-ADR-Hackintosh"
description: "OpenCore 1.0.9 EFI & macOS 26 Tahoe guide for Lenovo ThinkBook 16p 2025 (G6 ADR, Ryzen 9 8945HX + RTX 5060 Laptop + MT7925 + ALC257)"
readmeQualityOk: true
url: "https://github.com/Yangcheng811/ThinkBook-16p-2025-G6-ADR-Hackintosh"
language: "C"
languages: ["C", "ASL"]
languagePcts: [39, 23]
topics: ["hackintosh", "macos-tahoe", "mt7925", "nullmoth", "opencore", "rtx-5060", "ryzen-8945hx", "thinkbook-16p", "airdrop", "amd-hackintosh"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-11-21T14:21:16Z"
lastCommitAt: "2026-12-28T13:32:40Z"
lastReleaseAt: "2026-12-27T16:02:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 52
maintainers: ["Yangcheng811"]
openGraphImageUrl: "https://opengraph.githubassets.com/199efdb8b73608de0212d68c31c19fd5094cbc3bb758e2659a6b8143c450ab62/Yangcheng811/ThinkBook-16p-2025-G6-ADR-Hackintosh"
---

# Lenovo ThinkBook 16p 2025 (G6 ADR) Hackintosh EFI — macOS 26 Tahoe

**OpenCore 1.0.9** Hackintosh EFI and complete installation guide for the **Lenovo ThinkBook 16p 2025 (G6 ADR / Model `21U0`)**, powered by **NullMoth `1401` + `nvidia-macos-driver` v3.4.1** for **NVIDIA GeForce RTX 5060 Laptop GPU** Metal 3 acceleration, tested and verified on **macOS 26.7.3 – 26.7.5 (Tahoe)**.

> **Disclaimer & Safety Notes**
> 1. `PlatformInfo > Generic` (Serial Number / MLB / UUID / ROM) in this repository is sanitized with placeholders. **You MUST generate your own SMBIOS (`MacBookPro16,1`) before booting — do NOT boot with the all-zero `SystemUUID` (`00000000-...`), or macOS 26 Tahoe will stall during boot.**
> 2. **NEVER disable `Booter > Quirks > DisableVariableWrite = True` on this AMD platform** while `DevirtualiseMmio` or `SetupVirtualMap` is enabled — direct macOS NVRAM writes can cause certain AMD motherboards to fail POST.
