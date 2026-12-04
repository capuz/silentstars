---
repo: "sukov/PagedMediaViewer"
name: "PagedMediaViewer"
description: "Elegant media display library, comparable to native Photos app, supporting both images and videos."
readmeQualityOk: true
url: "https://github.com/sukov/PagedMediaViewer"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["interactive-transition", "ios-photos", "media-viewer-library", "presentationcontroller", "swift", "swift-package-manager", "transition-animation", "uikit", "uipageviewcontroller", "uiviewcontrolleranimatedtransitioning"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2025-09-20T21:41:42Z"
lastCommitAt: "2026-12-04T19:52:39Z"
lastReleaseAt: "2026-12-04T19:52:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 54
maintainers: ["sukov"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9b7aab9c4861362c199404578caf62e15320761d33dc76f468caeb07f9ded92/sukov/PagedMediaViewer"
---

# PagedMediaViewer

## Features

PagedMediaViewer is an elegant media display library, comparable to native Photos app, supporting both images and videos.

  - [x] Smooth thumbnail-to-fullscreen interactive transition with return animation
  - [x] UIKit and SwiftUI support
  - [x] Fullscreen display of any custom (media) view conforming to `PagedMediaItem` protocol
  - [x] Configurable header, footer, and playback controls
  - [x] Double tap & pinch to zoom with auto-hiding UI elements
  - [x] Adjustable presentation insets to allow underlying views to remain visible (e.g. promotional content)
  - [x] Comprehensive Unit & UI Test Coverage
  - [x] [Complete Documentation](https://sukov.github.io/PagedMediaViewer/)

## Demo

| Image transition | Video transition & zoom | Media items pagination |
|:---:|:---:|:---:|
||||

The previews are from the example project. To run the example project, clone the repo, and run `pod install` from the Example directory first.

## Usage 

### Quick Start

```Swift
let viewer = PagedMediaViewController(initialIndex: index)
viewer.pagedMediaDataSource = self
viewer.pagedMediaDelegate = self // optional
present(viewer, animated: true)
```
