---
repo: "AchrafKassioui/birdview"
name: "birdview"
description: "User interface experiment and JavaScript plugin."
readmeQualityOk: true
url: "https://github.com/AchrafKassioui/birdview"
homepage: "https://www.achrafkassioui.com/birdview/"
language: "JavaScript"
languages: ["JavaScript", "HTML", "CSS"]
languagePcts: [45, 29, 26]
stars: 10
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-02-16T14:47:54Z"
lastCommitAt: "2026-12-14T10:01:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 73
undervaluedScore: 64
maintainers: ["AchrafKassioui"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa130a215153735dae18116e6d59a90e42fecfb69a638c7747a69d140373c5f5/AchrafKassioui/birdview"
---

# Birdview.js

Get a glance at a whole web page with an aerial view.

## Demo & Documentation

Visit [**achrafkassioui.com/birdview**](https://www.achrafkassioui.com/birdview/).

## Known Issues

- In Mobile Safari, a fixed element with `backdrop-filter` can end up out of place after Birdview is disabled with a scroll. The same fixed elements without `backdrop-filter` stay in place.

## Change Log

### 3.0

Major update: Birdview is now a minimap. Previously, Birdview would fit the whole page in view regardless of length. Long pages would become too small to scan. Now, Birdview zooms out only to a point, and the zoomed out page becomes scrollable and behaves like a minimap in a code editor.

- New `zoom` setting: the maximum zoom out. Short pages just fit without scrolling.
- New `titles` setting: show section titles next to the minimap using the `data-birdview-title` attribute.
- New `jump_buttons`:  go to top and go to bottom buttons.
- New `birdview.pause()` and `birdview.resume()` methods: the shortcut, pinch and buttons do nothing while paused.
