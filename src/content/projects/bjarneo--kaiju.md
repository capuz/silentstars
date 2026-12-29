---
repo: "bjarneo/kaiju"
name: "kaiju"
description: "A Wayland OpenGL terminal emulator written in Blood"
readmeQualityOk: true
url: "https://github.com/bjarneo/kaiju"
homepage: "https://bjarneo.github.io/kaiju/"
language: "C"
languages: ["C"]
languagePcts: [99]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-29T18:09:35Z"
lastCommitAt: "2026-12-29T22:49:20Z"
lastReleaseAt: "2026-12-29T22:50:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 34
maintainers: ["bjarneo"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b36720e573421f61c43a078ff3097dbebd00c316423e2a067d8819609909b79/bjarneo/kaiju"
---

Kaiju is a terminal with 11 shaders, transparent glass, split panes, and tabs with kanji numbers. On Omarchy, it follows the colors of your theme.

**Linux only.** Kaiju needs a Wayland desktop. It does not run on macOS, Windows or X11.

**[Try it in your browser](https://bjarneo.github.io/kaiju/).** The page runs the same shader code as the terminal, and you can split its panes.

Click the picture to see the film with sound.

## Install

Download a build for x86_64 or arm64 from the [latest release](https://github.com/bjarneo/kaiju/releases/latest), or build Kaiju in 3 steps.

1. Install the packages. These names are for Arch.

   ```sh
   sudo pacman -S --needed git make clang wayland libxkbcommon mesa freetype2 harfbuzz fontconfig libpng libjpeg-turbo libwebp
   ```

2. Install [Blood](https://blood-lang.org). Kaiju needs version 0.0.22.

   ```sh
   curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh
   sh install.sh --version 0.0.22
   export PATH="$HOME/.blood/bin:$PATH"
   ```

3. Build Kaiju and start it.

   ```sh
   git clone https://github.com/bjarneo/kaiju
   cd kaiju
   make install
   ~/.local/bin/kaiju
   ```
