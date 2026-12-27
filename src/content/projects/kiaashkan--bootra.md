---
repo: "kiaashkan/Bootra"
name: "Bootra"
description: "Bootra — multi-boot USB creator for Windows ISOs (UEFI + Legacy). Copy ISOs to the drive and boot them. Designed and directed by KiA Ashkan, code written with Muse's help."
readmeQualityOk: true
url: "https://github.com/kiaashkan/Bootra"
homepage: "https://kia.loc.cc"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["bootable-usb", "multiboot", "rust", "uefi", "grub", "usb-creator", "windows-iso"]
stars: 56
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-18T13:51:07Z"
lastCommitAt: "2026-12-27T15:30:20Z"
lastReleaseAt: "2026-12-27T15:26:46Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 32
maintainers: ["kiaashkan"]
openGraphImageUrl: "https://opengraph.githubassets.com/07ae21ed031a9f3004dc49b499c05f2fc57570e0280db12d402c4ffb6ca1f6ef/kiaashkan/Bootra"
---

# Bootra

**Two modes: Multi (copy ISO files) and Single (write one ISO).**

**Multi** prepares a flash drive once; after that you simply copy
your `.iso` files onto the drive in Explorer, and at boot a menu lists
them and boots the one you pick. **Single** is Rufus-style: select one
ISO inside the app and Bootra extracts its files onto the drive, which
then boots that one Windows directly. Single uses ONE visible FAT32
partition for the whole drive - partitioned and formatted once, no
second boot partition - and boots with the ISO's own boot files
(bootmgr/BCD for Legacy, efi/boot for UEFI); an install.wim over
4 GB is split into install.swm parts with DISM. The two tabs are
fully independent. Each ISO is inspected by its contents at
boot-menu time and routed automatically - there is no per-app support
list to maintain:
