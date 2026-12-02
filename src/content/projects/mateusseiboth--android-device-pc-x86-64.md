---
repo: "mateusseiboth/android_device_pc_x86_64"
name: "android_device_pc_x86_64"
description: "Árvore de dispositivo do LineageOS 24.0 para PCs x86_64 (instalação em pasta, boot pelo GRUB)"
readmeQualityOk: true
url: "https://github.com/mateusseiboth/android_device_pc_x86_64"
homepage: "https://sourceforge.net/projects/capivaos/files/android-17/"
language: "C++"
languages: ["C++"]
languagePcts: [59]
stars: 360
forks: 19
openIssues: 18
closedIssues: 43
watchers: 6
contributors: 6
recentReleases: 0
createdAt: "2026-11-23T17:38:22Z"
lastCommitAt: "2026-12-01T23:57:29Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 25
maintainers: ["mateusseiboth", "postadelmaga", "bashgridgames"]
openGraphImageUrl: "https://opengraph.githubassets.com/57a18708ae8e9d8e863b9773da0bc4c19f4c60d01714e413ce94f4d2d1ca42c5/mateusseiboth/android_device_pc_x86_64"
---

# LineageOS 24.0 for x86_64 PCs

Device tree for `lineage_pc_x86_64`: LineageOS (Android 17) on ordinary PCs, installed into a folder on
an existing partition and booted through GRUB, in the spirit of Android-x86 and BlissOS.

## Status

| Part | State |
|---|---|
| Product, board, lunch | builds (`system.img`, live ISO) |
| Kernel | upstream 7.2 with Fedora's config + Android requirements, built with AOSP clang |
| Graphics | Mesa (radeonsi, iris, crocus, r600, nouveau, virgl, svga, softpipe; RADV, ANV, venus), minigbm on Mesa's GBM, drm_hwcomposer; virgl checked in QEMU/KVM (`virtio-vga-gl`); VMware and VirtualBox need their SVGA with 3D acceleration on (VirtualBox: VMSVGA) |
| Boot | `pc-init` initrd (folder install, live ISO); the live ISO boots to the desktop in QEMU/KVM; UEFI Secure Boot through shim + MOK checked in QEMU (shim, GRUB, signed kernel) |
