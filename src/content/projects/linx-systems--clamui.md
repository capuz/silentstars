---
repo: "linx-systems/clamui"
name: "clamui"
description: "ClamAV Desktop application ( GUI )"
readmeQualityOk: true
url: "https://github.com/linx-systems/clamui"
homepage: "https://clamui.com"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [67, 21]
topics: ["adwaita", "antivirus", "clamav", "clamav-client", "debian", "desktop", "flatpak", "gui", "open-source", "security"]
stars: 400
forks: 28
openIssues: 22
closedIssues: 178
watchers: 4
contributors: 14
recentReleases: 0
createdAt: "2025-12-29T15:05:33Z"
lastCommitAt: "2026-12-07T12:32:26Z"
lastReleaseAt: "2026-04-22T11:51:38Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 97
undervaluedScore: 35
maintainers: ["Pdzly", "dependabot[bot]", "hosted-weblate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1124757170/5b63d4f6-15f1-46ac-b66d-2901f3595591"
fundingLinks: ["GITHUB:https://github.com/linx-systems"]
---

# ClamUI

A modern Linux desktop interface for ClamAV, built with Rust, Tauri, and a React frontend.

[Website](https://clamui.com) · [Documentation](https://clamui.com/docs/) · [Blog](https://clamui.com/blog/) · [Issues](https://github.com/linx-systems/clamui/issues) · [Translate](https://hosted.weblate.org/engage/clamui/) · [Security](https://github.com/linx-systems/clamui/blob/HEAD/SECURITY.md)

## Install

ClamUI uses **host** ClamAV in every package format, so install that first:

```bash
sudo apt install clamav clamav-freshclam      # Debian / Ubuntu
sudo dnf install clamav clamav-freshclam      # Fedora
sudo pacman -S clamav                         # Arch Linux
```

Then pick a package:
