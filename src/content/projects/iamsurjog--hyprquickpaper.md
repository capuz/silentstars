---
repo: "iamsurjog/hyprquickpaper"
name: "hyprquickpaper"
description: "Wallpaper selector made using quickshell"
readmeQualityOk: true
url: "https://github.com/iamsurjog/hyprquickpaper"
language: "QML"
languages: ["QML"]
languagePcts: [93]
stars: 71
forks: 7
openIssues: 1
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-03T09:34:31Z"
lastCommitAt: "2026-12-01T11:58:24Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 25
maintainers: ["MiZentUi", "iamsurjog", "29121970t"]
openGraphImageUrl: "https://opengraph.githubassets.com/3779287370e46dd0f8a9d606062d5b6fb016a115c653c5370e05812dcba21520/iamsurjog/hyprquickpaper"
---

# HyprQuickPaper

Wallpaper selector made using quickshell.

> **Important**
>
> Make sure to read the entire config and usage sections before using.

## Demo

https://github.com/user-attachments/assets/0e7d08ca-2ec1-45e6-a216-348061faa714

## Key features

- Wallpaper selection with thumbnails
- Recursive wallpaper search
- Saves the position of the currently selected wallpaper
- Customizable colors using generation tools like Matugen

## Dependencies

- [quickshell](https://git.outfoxxed.me/quickshell/quickshell)
- [jq](https://github.com/jqlang/jq)
- file
- [ImageMagick](https://github.com/ImageMagick/ImageMagick)
## Installation

### Arch

Install dependencies

```bash
sudo pacman -S quickshell jq file imagemagick
```

Now just clone this repo into Quickshell's config folder

```bash
git clone https://github.com/iamsurjog/hyprquickpaper ~/.config/quickshell/hyprquickpaper
```

## Config

Go to the `config.json` file and change the `"wallpaper_path"` and the `"cache_path"` variables

Example `config.json`
