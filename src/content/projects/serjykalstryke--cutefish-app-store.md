---
repo: "serjykalstryke/cutefish-app-store"
name: "cutefish-app-store"
description: "App Store — a native software manager for Cutefish and NordOS on Debian, with Debian packages, Flatpak, Snap and AppImage support."
readmeQualityOk: true
url: "https://github.com/serjykalstryke/cutefish-app-store"
language: "Python"
languages: ["Python", "C++"]
languagePcts: [61, 38]
stars: 6
forks: 1
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-04T20:08:33Z"
lastCommitAt: "2026-12-27T15:28:33Z"
lastReleaseAt: "2026-12-22T19:08:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 56
maintainers: ["serjykalstryke", "wjk"]
openGraphImageUrl: "https://opengraph.githubassets.com/61bc3854d7f57f7a7f38a92dfb6d2d70669249a01f84a3567c3bf538a8e77e61/serjykalstryke/cutefish-app-store"
---

Find, install, and update apps on Cutefish OS.<br>
  Search Debian, Flatpak, Snap, and AppImage at once.

## Install

App Store [0.9.0][release] runs on Debian 13 with the Cutefish desktop.
Previously known as Cutefish App Center, the renamed package is designed
to replace existing installations while preserving user preferences.
Make sure the [Cutefish APT repository][apt] is enabled so APT can install
the native toolkit. Run `dpkg --print-architecture` to pick your download.

| Architecture | Download for Debian 13 |
| --- | --- |
| `amd64` | [64-bit Intel or AMD (.deb)][amd64] |
| `arm64` | [64-bit ARM (.deb)][arm64] |

You can [verify the package](https://github.com/serjykalstryke/cutefish-app-store/blob/HEAD/docs/USAGE.md#verify-a-download) with
[SHA256SUMS][checksums]. To install it, open a terminal in the download
folder and run

```sh
arch=$(dpkg --print-architecture)
sudo apt update
sudo apt install \
  "./cutefish-app-store_0.9.0_$arch.deb"
sudo apt update
```

The second `apt update` fetches the Debian app catalog and icons. Open
**App Store** from the application launcher or run `cutefish-app-store`.
