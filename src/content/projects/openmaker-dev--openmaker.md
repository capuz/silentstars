---
repo: "OpenMaker-Dev/openmaker"
name: "openmaker"
description: "Clean-room, open-source replacement for Claris FileMaker, written in Rust"
readmeQualityOk: true
url: "https://github.com/OpenMaker-Dev/openmaker"
homepage: "https://openmaker.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 12
forks: 2
openIssues: 842
closedIssues: 620
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-19T16:28:47Z"
lastCommitAt: "2026-12-16T16:24:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 88
undervaluedScore: 45
maintainers: ["ben-ihelputech"]
openGraphImageUrl: "https://opengraph.githubassets.com/93d093a02d0cead67aef117f90deef454a765075454f9477dd8907e6389166b9/OpenMaker-Dev/openmaker"
discussionCount: 0
---

# OpenMaker

An open-source replacement for Claris FileMaker, written in Rust:

- **OpenMaker** (`om-gui`), a desktop client compatible with FileMaker
  Pro 26. It opens files hosted by FileMaker Server or OpenMaker Server and
  `.fmp12` files on the computer itself, with FileMaker Pro's chrome:
  Browse, Find, Layout and Preview modes and the developer tools.
- **OpenMaker Go** (`mobile/`), a mobile client for iPhone, iPad and
  Android in the manner of FileMaker Go. Its Launch Center, sign-in,
  toolbars and menus are the platform's own (SwiftUI, Jetpack Compose);
  the file's layouts are drawn and run by the desktop client's window.
- **OpenMaker Server** (`om-server`), which hosts `.fmp12` files for
  FileMaker Pro clients the way FileMaker Server does.

On the desktop, Claris ships no Linux client, so Linux (Ubuntu) comes
first, then macOS and Windows. OpenMaker Go runs on iOS, iPadOS and
Android.
