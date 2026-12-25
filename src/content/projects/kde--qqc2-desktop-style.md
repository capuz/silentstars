---
repo: "KDE/qqc2-desktop-style"
name: "qqc2-desktop-style"
description: "Qt Quick Controls 2: Desktop Style"
readmeQualityOk: true
url: "https://github.com/KDE/qqc2-desktop-style"
homepage: "https://invent.kde.org/frameworks/qqc2-desktop-style"
language: "QML"
languages: ["QML", "C++"]
languagePcts: [63, 35]
stars: 87
forks: 22
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 71
recentReleases: 0
createdAt: "2017-05-16T08:04:36Z"
lastCommitAt: "2026-12-25T10:58:28Z"
status: "thriving"
tags: ["legacy_hero", "funded"]
healthScore: 76
undervaluedScore: 47
maintainers: ["nicolasfella", "CarlSchwan", "Montel"]
openGraphImageUrl: "https://opengraph.githubassets.com/0879cbddbe8c189407e20059b4be76b130b9554cfeef0080106fa356ed34ca14/KDE/qqc2-desktop-style"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# QQC2 Desktop Style

This is a style for Qt Quick Controls (also known as QQC2 in Qt5) which uses the application's [QStyle](https://doc.qt.io/qt-6/qstyle.html) to paint the controls in order to give them native look and feel.

This framework has no public API, applications should not (and cannot) use it directly. Instead, developers should add this framework as a dependency of their desktop apps.

## Usage

The name of the style is `org.kde.desktop`. 

On Plasma, this style is picked up automatically without the need to set an environment variable as long as both [Breeze](https://invent.kde.org/plasma/breeze) and [Plasma Integration](https://invent.kde.org/plasma/plasma-integration) are installed.

To support non-Plasma environments like Windows or GNOME, applications will need to define this style in code like [any other QQC style](https://doc.qt.io/qt-6/qtquickcontrols2-styles.html#using-styles-in-qt-quick-controls), e.g.:
