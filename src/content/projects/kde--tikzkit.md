---
repo: "KDE/tikzkit"
name: "tikzkit"
description: "WYSIWYG editor to create PGF/TikZ pictures"
readmeQualityOk: true
url: "https://github.com/KDE/tikzkit"
homepage: "https://invent.kde.org/graphics/tikzkit"
language: "C++"
languages: ["C++"]
languagePcts: [98]
stars: 10
forks: 4
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2015-09-18T12:11:13Z"
lastCommitAt: "2026-12-30T11:44:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 79
undervaluedScore: 63
maintainers: ["dhaumann"]
openGraphImageUrl: "https://opengraph.githubassets.com/670dfc1b68d4a11b6a186b03bc41c9a1ba7f0930912e77eb49ca93ce9ddcf0d0/KDE/tikzkit"
fundingLinks: ["GITHUB:https://github.com/KDE", "CUSTOM:https://kde.org/community/donations/"]
---

# TikZKit

Next to being a palindrome, TikZKit is a graphical what-you-see-is-what-you-get
(WYSIWYG) editor for PGF/TikZ. [PGF/TikZ](http://www.texample.net/tikz/examples/all/)
in turn is a markup package that allows to create most beautiful pictures in LaTeX.
The core features of TikZKit are:
1. Exact rendering as if you had generated the picture through LaTeX.
2. TikZ export, obtaining TikZ code that can easily be manipulated.

Please join tikzkit development to quickly get to a usable state.

## Architecture

TikZKit is written in modern C++ and Qt6.
It is organized in two libraries following the model/view concept, and the application:
1. tikzcore: This library provides the data model. The model entirely defines a
   TikZ picture. The model itself is represented by the class tikz::core::Document.
2. tikzui: This library provides the view. It renders the scene by using the
   QGraphicsView based on a tikz::core::Document.
3. TikZKit: The application is a thin wrapper around the libraries tikzcore and
   tikzui.
