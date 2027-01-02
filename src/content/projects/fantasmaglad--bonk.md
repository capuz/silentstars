---
repo: "FantasmaGlad/Bonk"
name: "Bonk"
description: "Writes bootable images to USB drives on Linux, FreeBSD, Windows, macOS and Android, and burns them to CD, DVD and BD on Linux and Android."
readmeQualityOk: true
url: "https://github.com/FantasmaGlad/Bonk"
homepage: "https://bonk-os.app"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["bootable-usb", "rust", "bonk", "cross-platform", "image-writer", "disc-burning"]
stars: 8
forks: 0
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-29T17:33:19Z"
lastCommitAt: "2027-01-02T10:40:18Z"
lastReleaseAt: "2026-12-26T10:58:31Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 79
undervaluedScore: 47
maintainers: ["FantasmaGlad", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1438751645/f57bd0f4-c831-4a3d-87c6-a86ae647f3ce"
fundingLinks: ["GITHUB:https://github.com/FantasmaGlad"]
discussionCount: 0
---

## What it does

Bonk checks an image, writes it to the drive, then reads the drive back and compares. The system disk of the computer is never offered or written, and the identity of the drive is checked again right before the write.

The [catalog](https://bonk-os.app/images/) is signed. An image Bonk downloads comes from the address its publisher gives and is checked against its hash; for the others, such as Windows, the catalog links the page of the publisher. Bonk also writes a local file, raw, compressed, or a virtual machine disk.

A Windows ISO becomes a drive that starts in UEFI, and in BIOS for x86 and x86_64. A [vault](https://bonk-os.app/docs/#vault) holds several ISO images on one drive and offers them in a menu.

`bonk verify` compares a drive or a disc with the image written to it as is, `bonk backup` copies a drive or a disc to a file, and `bonk format` returns a drive to storage. The commands that read or write a drive have a JSON output for scripts.

The network serves the catalog and the downloads asked for, directly, through a proxy or through Tor. An unreachable proxy or Tor stops the download and never falls back to a direct connection.
