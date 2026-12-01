---
repo: "oxydizer/rediwm"
name: "rediwm"
description: "RediWM is a Wayland compositor written in Zig (OpenGL ES) that includes  everything in one process"
readmeQualityOk: true
url: "https://github.com/oxydizer/rediwm"
homepage: "https://rediwm.redios.org"
language: "Zig"
languages: ["Zig"]
languagePcts: [73]
topics: ["compositor", "linux", "wayland", "wayland-compositor", "zig"]
stars: 238
forks: 13
openIssues: 3
closedIssues: 7
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-03T22:49:53Z"
lastCommitAt: "2026-12-01T09:46:01Z"
lastReleaseAt: "2026-11-03T04:14:25Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 94
undervaluedScore: 31
maintainers: ["Mel34", "oxydizer"]
openGraphImageUrl: "https://opengraph.githubassets.com/8107247b3dcc56c287c0d5b9bafccd6f7f251c4a77da284559eeb61e10bce9d3/oxydizer/rediwm"
discussionCount: 12
---

&nbsp;

**RediWM** is a [wlroots](https://gitlab.freedesktop.org/wlroots/wlroots) Wayland compositor that draws its **entire desktop shell in one process**: taskbar, start menu, settings, lock and login screens, notifications and on-screen displays.

No separate bar to configure. No launcher to bolt on. No notification daemon to wire up. **Just one desktop, built together.**

https://github.com/user-attachments/assets/a9f8529d-19c4-4a45-a4be-95a184bde15f

### Built-in apps

**Built-in shell and apps.** Taskbar, start menu, desktop icons, settings, file manager, image/PDF viewer and text editor. No separate Waybar, greeter, launcher or notification daemon is required.

**Wayland tools.** Works with `wlr-randr`, `kanshi`, `swaylock`, `swayidle`, `grim`, `wf-recorder`, `wayvnc` and docks.

## 🚀 Get RediWM

### Linux installer

**Arch and derivatives — including Artix and CachyOS — Debian, Ubuntu and Fedora:**

```sh
curl -fsSL https://rediwm.redios.org/install.sh | sh
```

Install the prebuilt release together with **`rediwm-dm`**:

```sh
curl -fsSL https://rediwm.redios.org/install.sh | sh -s -- --dm
```
