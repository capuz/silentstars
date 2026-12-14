---
repo: "DhaliwalX/fotufilm-engine"
name: "fotufilm-engine"
description: "Film simulation engine, Mac app, command-line tool, Resolve and Final Cut Pro plugins, and browser demo."
readmeQualityOk: true
url: "https://github.com/DhaliwalX/fotufilm-engine"
homepage: "https://fotufilm.com/"
language: "Swift"
languages: ["Swift", "C++"]
languagePcts: [48, 23]
stars: 245
forks: 35
openIssues: 13
closedIssues: 10
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-09-05T19:20:32Z"
lastCommitAt: "2026-12-14T19:57:00Z"
lastReleaseAt: "2026-09-11T23:22:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 26
maintainers: ["DhaliwalX", "mtietz"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf10885ed04f8cf476bd5e852a2666f46907a08cb2d2cb1a9c6121bbb5d1a3cb/DhaliwalX/fotufilm-engine"
discussionCount: 0
---

# Fotufilm engine

Fotufilm is an open-source film simulation engine for photos and video. It models
how light exposes photographic film, how the image develops into dye or silver,
and how that film becomes a print, scan, or viewed transparency. Color, contrast,
grain, and halation follow the selected film's properties and the process used
to render it.

This repository includes the shared engine, command-line tool, cross-platform desktop and mobile editor,
plug-ins for DaVinci Resolve, Final Cut Pro, and Lightroom Classic, and browser photo and video editor.

[Download for Mac](https://github.com/DhaliwalX/fotufilm-engine/releases/latest/download/Fotufilm-macOS.pkg) · [How to use](https://github.com/DhaliwalX/fotufilm-engine/blob/HEAD/docs/how-to-use.html) · [Documentation](https://github.com/DhaliwalX/fotufilm-engine/blob/HEAD/docs/documentation.html) · [](https://apps.apple.com/app/id6792911908)

## How the film model works

The model follows the stages between scene light and a finished photograph:

```mermaid
flowchart LR
    A[Scene light] --> B[Film exposure]
    B --> C[Development and grain]
    C --> D[Print, scan, or direct view]
    D --> E[Output image]
```
