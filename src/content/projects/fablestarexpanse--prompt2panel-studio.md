---
repo: "Fablestarexpanse/Prompt2Panel-Studio"
name: "Prompt2Panel-Studio"
description: "Prompt2Panel: a desktop app for making comics with your own ComfyUI. Script, page layouts, art, touch-ups, lettering and book export (EPUB, CBZ, PDF)."
readmeQualityOk: true
url: "https://github.com/Fablestarexpanse/Prompt2Panel-Studio"
homepage: "https://github.com/Fablestarexpanse/Prompt2Panel-Studio/wiki"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["ai-art", "comfyui", "comic-maker", "comics", "desktop-app", "dioxus", "lettering", "rust", "stable-diffusion", "windows"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-16T00:20:12Z"
lastCommitAt: "2026-12-17T22:56:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 55
maintainers: ["Fablestarexpanse", "EnragedAntelope"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f6d71b5037462cace0dad259591b8cdc8e450ad4a7a22ad2c58303b4e648d30/Fablestarexpanse/Prompt2Panel-Studio"
---

# Prompt2Panel

Prompt2Panel is a Windows desktop app for making comics with ComfyUI: a script becomes pages of panels, the panels get art from your own models, the art gets lettering, and the pages become a book.

## Install

There is no installer; it runs from source. Install [Rust](https://rustup.rs) and [Git](https://git-scm.com), clone this repository, and double-click `launch.bat`. The first run builds the app, which takes a few minutes. `update.bat` pulls the latest source and rebuilds. Prompt2Panel has no updater: it never looks for a new version or installs one by itself.

Or in a Command Prompt (`cmd`). Skip the first line if Git and Rust are already installed, and open a new Command Prompt after it so `git` and `cargo` are found:

```cmd
winget install --id Git.Git -e && winget install --id Rustlang.Rustup -e
git clone https://github.com/Fablestarexpanse/Prompt2Panel-Studio.git
cd Prompt2Panel-Studio
launch.bat
```

To update later, close Prompt2Panel, then in that folder:

```cmd
update.bat
```
