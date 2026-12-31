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
stars: 28
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-10T22:15:15Z"
lastCommitAt: "2026-12-30T11:07:58Z"
lastReleaseAt: "2026-12-18T17:44:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 44
maintainers: ["jacquesh82", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/380106bbd4621f212f214a500c4b2b7d546a184fbc0ca03f6d824cd6984ced00/jacquesh82/hyprdesk"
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
