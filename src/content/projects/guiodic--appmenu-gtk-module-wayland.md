---
repo: "guiodic/appmenu-gtk-module-wayland"
name: "appmenu-gtk-module-wayland"
description: "GTK-plugin for global menu on Wayland"
readmeQualityOk: true
url: "https://github.com/guiodic/appmenu-gtk-module-wayland"
language: "C"
languages: ["C"]
languagePcts: [90]
stars: 29
forks: 5
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-02-05T08:15:43Z"
lastCommitAt: "2026-12-29T13:48:23Z"
lastReleaseAt: "2026-11-30T11:31:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 54
maintainers: ["guiodic", "remilia-dev", "paulmcauley"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1150391525/e9b9b07a-68e9-4f3a-977c-0542e73bbec9"
---

# GTK 3/4 modules for Global Menu on Plasma Wayland

These modules export GTK3 and GTK4 application menus over D-Bus using the
`com.canonical.dbusmenu` interface. On native Wayland, they use the
[KDE AppMenu protocol](https://wayland.app/protocols/kde-appmenu) to
associate each menu with its window.

This enables the user to use the menu bar of the active GTK application in Plasma’s **Global Menu**
widget or in a window decoration that supports global menus (e.g. [Material Decoration with LIM](https://github.com/guiodic/material-decoration)).

| Application | Supported in a Plasma Wayland session |
| :--- | :--- |
| GTK3 | Applications with a menu bar, including those running through XWayland |
| GTK4 | Native Wayland applications with a `GtkPopoverMenuBar`, one menu bar per window |

If a GTK4 application only has a hamburger menu, it will keep that menu in
the window. The module does not turn it into a menu bar.
