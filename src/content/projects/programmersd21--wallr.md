---
repo: "programmersd21/wallr"
name: "wallr"
description: "gpu accelerated animated wallpaper engine for wayland"
readmeQualityOk: true
url: "https://github.com/programmersd21/wallr"
homepage: "https://crates.io/crates/wallr"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
topics: ["animation", "daemon", "desktop-customization", "gif-wallpaper", "gifsicle", "gpu-accelerated", "hyprland", "linux", "live-wallpaper", "material-you"]
stars: 227
forks: 7
openIssues: 0
closedIssues: 15
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-08-01T12:12:05Z"
lastCommitAt: "2026-12-27T07:44:34Z"
lastReleaseAt: "2026-08-07T12:54:08Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 96
undervaluedScore: 30
maintainers: ["programmersd21", "Luquatic", "DZZc0rd"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1319265349/c00dd967-8e22-4bab-b1b7-50b7e44fa1c0"
fundingLinks: ["GITHUB:https://github.com/programmersd21"]
discussionCount: 12
---

**animated wallpapers for wayland**

image, gif, and video wallpapers for layer-shell compositors.

[view demo](#demo) · [documentation](https://github.com/programmersd21/wallr/blob/HEAD/docs/README.md) · [contribute](https://github.com/programmersd21/wallr/blob/HEAD/CONTRIBUTING.md)

## demo

## overview

wallr is a rust wallpaper daemon and command-line client for linux wayland sessions. it places a background surface on each output through `wlr-layer-shell`, then uses shared-memory buffers for eligible static images and wgpu for transitions and live media.

wallr supports image and gif playback, ffmpeg video, per-output scaling, transitions, wallpaper history, and optional color-theme hooks. its wgpu device and rendering pipelines are shared across outputs. video decoders and video textures are currently per output.
