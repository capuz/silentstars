---
repo: "KDE/xdg-desktop-portal-kde"
name: "xdg-desktop-portal-kde"
description: "A backend implementation for xdg-desktop-portal that is using Qt/KDE"
readmeQualityOk: true
url: "https://github.com/KDE/xdg-desktop-portal-kde"
homepage: "https://invent.kde.org/plasma/xdg-desktop-portal-kde"
language: "C++"
languages: ["C++"]
languagePcts: [80]
stars: 85
forks: 30
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 70
recentReleases: 0
createdAt: "2017-02-06T08:36:08Z"
lastCommitAt: "2026-12-21T10:36:25Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 79
undervaluedScore: 49
maintainers: ["Sodivad", "bhush9", "Montel"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7616733ae52972a5b9cfd16e08de0ba087d8d0e2adcb81dc438ce9ad038cddd/KDE/xdg-desktop-portal-kde"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# xdg-desktop-portal-kde

A backend implementation for [xdg-desktop-portal](http://github.com/flatpak/xdg-desktop-portal)
that is using Qt/KF6.

## Building xdg-desktop-portal-kde

### Dependencies:
 - xdg-desktop-portal (runtime dependency)
 - Qt 6 (build dependency)
 - KDE Frameworks - KCoreAddons, KI18n, KNotifications(build dependency)

### Build instructions:
```
$ mkdir build && cd build
$ cmake .. [your_options]
$ make -j5
$ make install
```

## Testing xdg-desktop-portal-kde

The repository [xdg-portal-test-kde](https://invent.kde.org/libraries/xdg-portal-test-kde) contains a simple test application.
