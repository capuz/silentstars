---
repo: "fyne-io/fyne-x"
name: "fyne-x"
description: "Community extensions to the cross platform GUI in Go based on Material Design"
readmeQualityOk: true
url: "https://github.com/fyne-io/fyne-x"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["hacktoberfest", "go", "golang", "gui", "fyne"]
stars: 355
forks: 69
openIssues: 15
closedIssues: 12
watchers: 19
contributors: 28
recentReleases: 0
createdAt: "2020-12-05T21:32:49Z"
lastCommitAt: "2026-12-22T10:35:38Z"
status: "thriving"
tags: ["needs_contributors", "legacy_hero"]
healthScore: 67
undervaluedScore: 24
maintainers: ["andydotxyz", "metal3d", "troclaux"]
openGraphImageUrl: "https://opengraph.githubassets.com/d2c013b88ccb2443d8dda552ac62293352df952bf0ad4c5cc52fe04029b0a394/fyne-io/fyne-x"
discussionCount: 3
---

# About

This repository holds community extensions for the [Fyne](https://fyne.io) toolkit.

This is in early development and more information will appear soon.

## Layouts

Community contributed layouts.

`import "fyne.io/x/fyne/layout"`

### Responsive Layout

The responsive layout provides a "bootstrap like" configuration to automatically make containers and canvas reponsive to the window width. It reacts to  the window size to resize and move the elements. The sizes are configured with a ratio of the **container** width (`0.5` is 50% of the container size).

The responsive layout follow the [bootstrap size breakpoints](https://getbootstrap.com/docs/4.0/layout/overview/#responsive-breakpoints):

- extra small for window width <= 576px
- small for window width <= 768
- medium for window width <= 992
- large for window width <= 1200
- extra large for window width > 1200

To use a responsive layout:

```go
layout := NewResponsiveLayout(fyne.CanvasObject...)
```

Optionally, Each canvas object can be encapsulated with `Responsive()` function to give the sizes:
