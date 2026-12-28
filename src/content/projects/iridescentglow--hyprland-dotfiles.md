---
repo: "IridescentGlow/hyprland-dotfiles"
name: "hyprland-dotfiles"
description: "My personal hyprland starting dotfiles built for speed and visual consistency. Includes modular configurations, custom keybinds, and a clean Wayland workflow."
readmeQualityOk: true
url: "https://github.com/IridescentGlow/hyprland-dotfiles"
homepage: "https://luminaraportfolio.netlify.app/"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [43, 24]
topics: ["archlinux", "cava", "config", "dotfiles", "dotfiles-linux", "hyprland", "linux", "pywal", "rice", "swaync"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-06T08:38:30Z"
lastCommitAt: "2026-12-28T14:27:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 42
maintainers: ["IridescentGlow"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2f29beb867e882fc0e648723928a061589ea2f61cbfbceb5f2560991ac2a42f/IridescentGlow/hyprland-dotfiles"
discussionCount: 0
---

# Hyprland Dotfiles

My personal Hyprland rice — Lua-based config, wallpaper/color sync, custom keybinds, and a themed swaync/waybar setup.

## Table of Contents

- [Dependencies](#dependencies)
- [Wallpaper & Color Sync](#wallpaper--color-sync)
- [Waybar](#waybar)
- [SwayNotificationCenter (swaync)](#swaynotificationcenter-swaync)
- [Workspace 1 — Tiled Dashboard Layout](#workspace-1--tiled-dashboard-layout)
- [Toggle Scripts](#toggle-scripts)
- [Liquid-Glass Terminals](#liquid-glass-terminals)
- [Lock Screen](#lock-screen)
- [Japanese Mode](#japanese-mode)
- [Animated & Liquid Wallpapers](#animated--liquid-wallpapers)
- [Window Rules & Transparency](#window-rules--transparency)
- [Terminal (kitty) Tricks](#terminal-kitty-tricks)
- [GRUB Theme](#grub-theme)
- [SDDM Theme (Pixie)](#sddm-theme-pixie)
- [Notes on the Hyprland Lua Config](#notes-on-the-hyprland-lua-config)

---

## Dependencies

```bash
sudo pacman -S waypaper swww jq btop cava unimatrix yazi tty-clock
yay -S python-pywal
```

Other tools referenced below: `swaync`, `waybar`, `kitty`, `pipes.sh`, `fastfetch`.

---
