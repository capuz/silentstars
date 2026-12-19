---
repo: "jacquesh82/hyprdesk"
name: "hyprdesk"
description: "A complete desktop environment for Hyprland in native Rust, on the freedesktop.org standards, with systemd or OpenRC. Bar, dock, launcher, widgets, login and lock screens, XDG portals, settings that write Hyprland's config, and apps with their own packages: HyprFiles, HyprTerm, HyprNote, HyprCalc, HyprPerf, HyprStore. Optional LYRA assistant."
readmeQualityOk: true
url: "https://github.com/jacquesh82/hyprdesk"
homepage: "https://hyprdesk.mindlog.today/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["desktop-environment", "hyprland", "iced", "linux", "lua", "rust", "wayland", "desktop", "greetd", "launcher"]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-10T22:15:15Z"
lastCommitAt: "2026-12-19T09:35:12Z"
lastReleaseAt: "2026-11-22T14:56:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 84
undervaluedScore: 45
maintainers: ["jacquesh82"]
openGraphImageUrl: "https://opengraph.githubassets.com/c1c8223d2c48ff5f5af908f1533a7ba3671c6c9372dfde8c29cf13e97af43ed9/jacquesh82/hyprdesk"
fundingLinks: ["GITHUB:https://github.com/jacquesh82"]
---

# hyprdesk

[Version française](https://github.com/jacquesh82/hyprdesk/blob/HEAD/README.fr.md)

**A complete desktop environment for [Hyprland](https://hyprland.org),
built on the freedesktop.org standards, that stays out of your way until
you call it.**

hyprdesk turns Hyprland into a full desktop without giving up tiling. It
includes a bar, dock, launcher, desktop icons and widgets, notifications,
login and lock screens, and a settings drawer. It is all native Rust: a
daemon draws the desktop, and small dedicated binaries handle the lock
screen, the login screen, the polkit agent and the theme engine. You
configure it from the drawer or in Lua.

It is a real desktop, not a set of widgets on top of a compositor: it
follows the [freedesktop.org](https://www.freedesktop.org) specifications,
names itself as the session's desktop, and serves what apps expect from GNOME
or KDE (portals, notifications, tray, polkit, Secret Service, AT-SPI). GTK,
Qt, Electron and Flatpak apps find their dialogs in place, drawn by hyprdesk.
