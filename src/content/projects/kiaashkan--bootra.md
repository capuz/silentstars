---
repo: "kiaashkan/Bootra"
name: "Bootra"
description: "Multi-boot USB creator for Windows ISOs - copy ISOs to the drive and boot them (UEFI + Legacy)"
readmeQualityOk: true
url: "https://github.com/kiaashkan/Bootra"
homepage: "https://kia.loc.cc"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["bootable-usb", "legacy", "multiboot", "rust", "uefi", "usb", "windows"]
stars: 56
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-12-18T13:51:07Z"
lastCommitAt: "2026-12-24T12:35:10Z"
lastReleaseAt: "2026-12-24T12:37:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 29
maintainers: ["kiaashkan"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfcb591a2ead0ed77a572791aa49183ce6a97877a793182b89c67c1b0a58aabd/kiaashkan/Bootra"
---

# Bootra

**Prepare a USB drive. Copy ISO files onto it. Boot and install.**

Bootra prepares a flash drive for booting once. After that you simply copy
your `.iso` files onto the drive in Explorer - there is no ISO
selection inside the app. At boot, a menu lists the ISO files on the drive
and boots the one you pick. Each ISO is inspected by its contents at
boot-menu time and routed automatically - there is no per-app support
list to maintain:

- **Windows install ISO** (carries `setup.exe` and/or an install image
  `sources/install.wim|esd|swm`): starts Windows Setup, with the ISO
  mounted for it.
- **Generic WinPE/recovery ISO** (a `boot.wim` but no Windows Setup -
  partition, backup, recovery and similar tools): boots its own WinPE
  shell unmodified, exactly as the tool expects.
- **Non-bootable ISO** (no `boot.wim`, e.g. a data or driver-pack ISO):
  listed as "(not bootable)"; selecting it explains why and returns to
  the menu.

Windows 10 ISO boot to Setup is proven on real hardware (UEFI and
Legacy BIOS). Windows 7 is handled architecturally (see below) but
its end-to-end hardware retest is still pending - see Status and
COMPATIBILITY.md for the full matrix.
