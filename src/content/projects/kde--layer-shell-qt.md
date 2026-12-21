---
repo: "KDE/layer-shell-qt"
name: "layer-shell-qt"
description: "Qt component to allow applications to make use of the Wayland wl-layer-shell protocol."
readmeQualityOk: true
url: "https://github.com/KDE/layer-shell-qt"
homepage: "https://invent.kde.org/plasma/layer-shell-qt"
language: "C++"
languages: ["C++"]
languagePcts: [78]
stars: 53
forks: 6
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 21
recentReleases: 0
createdAt: "2021-04-02T11:44:02Z"
lastCommitAt: "2026-12-21T10:35:06Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 64
undervaluedScore: 28
maintainers: ["bhush9", "Montel", "ivanbarsukov"]
openGraphImageUrl: "https://opengraph.githubassets.com/53923b52640b963d5cf9a014cea1a770963400f83f72a8180667d96e9b65ccb0/KDE/layer-shell-qt"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# LayerShellQt

This component is meant for applications to be able to easily use clients based on wlr-layer-shell.

Here you can read about what the protocol does and how shells work:
https://drewdevault.com/2018/07/29/Wayland-shells.html

Report issues in this component here:
https://bugs.kde.org/enter_bug.cgi?product=layer-shell-qt

## Usage

### CMake

To use it from a CMake project you'll need to:
```
find_package(LayerShellQt REQUIRED)
```

Then it will offer us the target `LayerShellQt::Interface` that we can link to to get access to this framework.

### C++

You can use `LayerShellQt::Shell::useLayerShell();` to enable it before any clients are created.

The class `LayerShellQt::Window` will give us access to surface-specific settings. We can get it by using `LayerShellQt::Window::get(window)` on whatever `QWindow` we need to tweak.
