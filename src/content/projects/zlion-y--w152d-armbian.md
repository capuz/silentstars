---
repo: "Zlion-Y/w152d-armbian"
name: "w152d-armbian"
description: "W152D / S905L4 Armbian Porting Notes: Stock Kernel, kexec, RAM rootfs, SSH Verification, and USB Boot Research"
originalDescription: "W152D / S905L4 Armbian 适配记录：原厂内核、kexec、RAM rootfs、SSH 验证与 USB 启动研究"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Zlion-Y/w152d-armbian"
language: "C"
languages: ["C", "Shell"]
languagePcts: [52, 23]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-11-19T14:22:31Z"
lastCommitAt: "2026-12-08T13:46:19Z"
lastReleaseAt: "2026-12-08T13:37:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 60
maintainers: ["Zlion-Y", "mmlxm2025", "haospage"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd38c3914a535e34becb7c0b9ae5ee7dd64f54c4a19c39b94eed052685b11a27/Zlion-Y/w152d-armbian"
---

# ZTE W152D Armbian

This repository provides the Armbian images, board-level source code, and tutorial entry point for the ZTE W152D (Amlogic S905L4 / GXLX4). The W152D uses the box's built-in U-Boot. ophub provides board-type packaging, kernel release packages, and SC2355 Wi-Fi firmware. This repository maintains the corresponding porting patches, experimental drivers, build tools, and on-device test records.

- **Trial from a USB drive**. On the latest monthly Release, select the Ubuntu or Debian ARM64 Server image whose filename contains `_amlogic_w152d_`, along with `SHA256SUMS` on the same page. [Download monthly image](https://github.com/Zlion-Y/w152d-armbian/releases/latest)
- **Write to built-in eMMC**. The same batch of Releases includes the tested `Armbian_W152D_Bookworm_6.12.119_v0.4.2.img.gz` installer image. After booting this image from a USB drive, use the built-in installer to write it to eMMC. [eMMC installation tutorial](https://github.com/Zlion-Y/w152d-armbian/blob/HEAD/docs/EMMC_INSTALL.md)
- **Find a tested standalone USB image**. v0.4.3 is an accepted Bookworm USB image. [v0.4.3 release page](https://github.com/Zlion-Y/w152d-armbian/releases/tag/v0.4.3)
