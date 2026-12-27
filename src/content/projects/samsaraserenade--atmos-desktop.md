---
repo: "samsaraserenade/atmos-desktop"
name: "atmos-desktop"
description: "A desktop for Arch Linux, inspired by Windows. No desktop icons, just a space you can drag around like a canvas."
readmeQualityOk: true
url: "https://github.com/samsaraserenade/atmos-desktop"
homepage: "https://atmos.you"
language: "JavaScript"
languages: ["JavaScript", "C++"]
languagePcts: [52, 42]
topics: ["desktop-environment", "electron", "extension", "arch-linux", "hyprland", "linux", "wayland", "windows-alternative"]
stars: 36
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2026-09-24T11:02:00Z"
lastCommitAt: "2026-12-27T18:22:28Z"
lastReleaseAt: "2026-09-29T16:21:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 41
maintainers: ["samsaraserenade", "Sifr-Dev", "emoculan"]
openGraphImageUrl: "https://opengraph.githubassets.com/3fe9cd592714cdf73662a412699db8e790a252434a2dc233437e0b4df9721089/samsaraserenade/atmos-desktop"
---

Atmos is a desktop for Arch Linux, inspired by Windows. No desktop icons, just
a space you can drag around like a canvas.

It's free, open source and a solo project, on a custom Wayland compositor based
on Hyprland.

## Install

**Step 1:** Boot the latest [Arch ISO](https://archlinux.org/download/), run
archinstall and set:

- Profile: Minimal
- Network: NetworkManager
- User account: yourself, as a superuser (sudo)
- Locales: your keyboard layout, language and time zone
- NVIDIA's open driver, if you have an NVIDIA card

**Step 2:** Sign into your account and run:

```sh
curl -fsSL https://atmos.you/install -o install.sh
bash install.sh
```

Then press Enter to reboot, and it's done! Run it again to update or repair.

More in [docs/INSTALL.md](https://github.com/samsaraserenade/atmos-desktop/blob/HEAD/docs/INSTALL.md), and how to
[remove it](https://github.com/samsaraserenade/atmos-desktop/blob/HEAD/docs/INSTALL.md#removing-atmos).

## Features

### Desktop

- Taskbar and launcher
- Floating windows with snap layouts
- Alt+Tab for windows, Super+Tab to see everything at once
- Video, GIF and image wallpapers
- Snipping Tool and screen recorder
- Terminal
