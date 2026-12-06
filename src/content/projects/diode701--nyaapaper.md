---
repo: "diode701/nyaapaper"
name: "nyaapaper"
description: "Linux Wallpaper Engine front end"
readmeQualityOk: true
url: "https://github.com/diode701/nyaapaper"
language: "C++"
languages: ["C++", "QML"]
languagePcts: [51, 30]
topics: ["anime", "archlinux", "desktop-customization", "gpu-selection", "gui", "linux", "linux-wallpaperengine", "multi-mon", "ricing", "cpp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-04-24T13:48:46Z"
lastCommitAt: "2026-12-06T12:28:02Z"
lastReleaseAt: "2026-12-06T06:12:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 65
maintainers: ["diode701"]
openGraphImageUrl: "https://opengraph.githubassets.com/916e33ecc46de8ad21e595398697b9e680c6b6ec059c10100d4e3242b57b68a3/diode701/nyaapaper"
discussionCount: 1
---

---

Nyaa Paper lets you browse your Wallpaper Engine workshop subscriptions, tweak
each wallpaper's properties, and give every monitor its own wallpaper, settings
and GPU. Playlists can rotate wallpapers on a timer, and since a background
daemon runs them, closing the window does not stop anything.

It is a rewrite of the original JavaFX app, which still lives on the `java`
branch. The design and behaviour are the same, but the app is now two native
processes shipped as a Flatpak that bundles its own engine, so there is no Java
to install and no JVM heap to tune.

```
nyaa-paperd    Rust daemon   owns the wallpaper engines, scans the workshop,
                             runs playlists, keeps going when the window closes
nyaa-paper-qt  C++ / QML     the window: title, library, properties, playlists, settings
```

The two talk over D-Bus (`org.nyaa.Paper`, with the interfaces in
`interfaces/*.xml`). The client builds the full engine command line, and the
daemon only starts, schedules and stops engines. This way the daemon never
needs to know what a wallpaper property is, and the UI can change without
touching it.
