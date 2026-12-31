---
repo: "KDE/ksvg"
name: "ksvg"
description: "Components for handling SVGs"
readmeQualityOk: true
url: "https://github.com/KDE/ksvg"
homepage: "https://invent.kde.org/frameworks/ksvg"
language: "C++"
languages: ["C++"]
languagePcts: [90]
stars: 9
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 196
recentReleases: 0
createdAt: "2023-05-10T10:01:02Z"
lastCommitAt: "2026-12-31T10:25:34Z"
status: "thriving"
tags: ["funded"]
healthScore: 75
undervaluedScore: 72
maintainers: ["nicolasfella", "kossebau", "Montel"]
openGraphImageUrl: "https://opengraph.githubassets.com/e3eb6984541fd8b2ee6c8c2243fcde6e5c3be6ef112829c8ce73b4fbcb72a3f1/KDE/ksvg"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# KSvg
A library for rendering SVG-based themes with stylesheet re-coloring and in-process caching.

## Introduction
KSvg provides both C++ classes and QtQuick components to render svgs based on image packs.
Compared to plain QSvg, it caches rendered images in memory with QPixmapCache, and can re-color
properly crafted svg shapes that include internal stylesheets.

The default behavior is to re-color with the application palette, making it possible to create UI elements in SVG.

## C++
In C++ there are 3 main classes, usable also in QWidget applications with a QPainter-compatible API:

* ``ImageSet``: Used to tell the other classes where to find the SVG files: by default, SVG "themes"
                will be searched in the application data dir (share/application_name/theme_name)
* ``Svg``: Class to used to render Svg files: it loads a file with ``setImagePath`` using relative paths
            to the theme specified in ``ImageSet``
* ``FrameSvg``: A subclass of Svg used to render 9-patch images, such as Buttons, where you want to stretch
                only the central area but not the edges

## QML
Import QML bindings with ``import org.kde.ksvg 1.0 as KSvg``.
