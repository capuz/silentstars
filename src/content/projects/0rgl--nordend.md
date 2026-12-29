---
repo: "0rgl/nordend"
name: "nordend"
description: "A native file manager for Wayland: fast, light and safe. No GTK, no Qt, no GLib: C++23 on Wayland and OpenGL ES."
readmeQualityOk: true
url: "https://github.com/0rgl/nordend"
homepage: "https://0rgl.github.io/nordend/"
language: "C++"
languages: ["C++"]
languagePcts: [98]
topics: ["file-manager", "linux", "noctalia", "opengl-es", "wayland", "sandbox", "cpp23"]
stars: 99
forks: 6
openIssues: 2
closedIssues: 61
watchers: 2
contributors: 4
recentReleases: 10
createdAt: "2026-10-26T16:48:16Z"
lastCommitAt: "2026-12-29T22:51:21Z"
lastReleaseAt: "2026-11-13T17:45:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 39
maintainers: ["0rgl", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef86f811a25b288fff31801059d9e83e0bf82e70aaed7722524286afd6711114/0rgl/nordend"
---

No GTK, no Qt, no GLib: C++23 straight on Wayland and OpenGL ES.<br>
  At home on any Wayland desktop.

> **Note**
>
> **Latest update · Nordend 0.21.1**
>
> **Fixes for deleting, copying and dragging.** Shift+Delete in the trash, the question about a taken
> name and a drag could act on a file that was not chosen. `nordend-setup` installs the package where
> there is one.
> [Install it](#install).

## Install

Nordend is young software. It was built with safety in mind, but some bugs may still occur. It
requires Linux with a Wayland compositor that supports xdg-shell and a GPU driver with OpenGL ES
3.0 support. It has been successfully tested on Hyprland, Umbriel, Niri, GNOME and Plasma.

**One command, for most distributions:**

```sh
curl -fsSL https://0rgl.github.io/nordend/setup | sh
```

It opens a small menu, where Enter installs Nordend. On current Fedora, Debian, Ubuntu, Arch and
openSUSE Tumbleweed you get a package that updates with the rest of your system. Elsewhere the script
builds the latest release from source. It shows every command before running it and asks before it
uses `sudo`. Run the same line again to change the settings or uninstall Nordend.
