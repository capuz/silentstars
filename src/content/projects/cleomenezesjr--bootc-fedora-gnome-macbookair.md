---
repo: "CleoMenezesJr/bootc-fedora-gnome-macbookair"
name: "bootc-fedora-gnome-macbookair"
description: "A bootc immutable Fedora 44 image with GNOME Shell, tailored for MacBook Air hardware"
readmeQualityOk: true
url: "https://github.com/CleoMenezesJr/bootc-fedora-gnome-macbookair"
language: "Dockerfile"
languages: ["Dockerfile"]
languagePcts: [83]
stars: 9
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-03T15:24:52Z"
lastCommitAt: "2026-12-05T19:41:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 46
undervaluedScore: 20
maintainers: ["CleoMenezesJr"]
openGraphImageUrl: "https://opengraph.githubassets.com/d1f91a5400645adb4dbba5b9c4607e426aacef25448c1d4ce443b3fdef4ebffe/CleoMenezesJr/bootc-fedora-gnome-macbookair"
---

# bootc-fedora-gnome-macbookair

Immutable Fedora 45 image with GNOME Shell 51, tailored for MacBook Air hardware. Automated daily builds via GitHub Actions.

> **Tested on:** MacBook Air A1466 (Mid 2012 – 2017)

## Architecture

| Component | Details |
|-----------|---------|
| **Base** | Fedora Linux 45 (`quay.io/fedora/fedora-bootc:45`) |
| **Desktop** | GNOME Shell 51 (minimal install, no weak deps) |
| **WiFi** | Broadcom `akmod-wl` via RPMFusion Non-Free |
| **Camera** | FaceTimeHD via [mulderje/facetimehd-kmod](https://copr.fedorainfracloud.org/coprs/mulderje/facetimehd-kmod/) COPR + [firmware](https://github.com/patjak/facetimehd-firmware) |
| **Filesystem** | Btrfs with subvolumes (root, var, home) |
| **Timezone** | America/Santiago (Chile) |
| **Fan Control** | [`mbpfan`](https://github.com/linux-on-mac/mbpfan) (built from source v2.5.0) |
| **Video Accel** | `libva-intel-media-driver` (VA-API) |
| **Flatpaks** | User-level (`--user`) via first-login bootstrap |
