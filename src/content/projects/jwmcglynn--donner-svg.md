---
repo: "jwmcglynn/donner-svg"
name: "donner-svg"
description: "A native SVG editor built on its own SVG2 and CSS3 engine, written from scratch in C++20."
readmeQualityOk: true
url: "https://github.com/jwmcglynn/donner-svg"
homepage: "https://svgeditor.live/"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["svg", "css3", "cpp20", "cpp", "svg2"]
stars: 36
forks: 3
openIssues: 140
closedIssues: 744
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2018-12-14T07:29:02Z"
lastCommitAt: "2026-12-26T23:26:15Z"
lastReleaseAt: "2026-12-26T17:29:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 97
undervaluedScore: 63
maintainers: ["jwmcglynn"]
openGraphImageUrl: "https://opengraph.githubassets.com/af118ca233052fabf4ede88626008d8d2f7f370c82e887dcdd7be23a05b4a976/jwmcglynn/donner-svg"
discussionCount: 1
---

# Donner SVG Editor & Engine

Donner is a native SVG editor, and the SVG2 and CSS3 engine that powers it, written from scratch in
C++20. The engine aims for the correctness, security, and performance you'd expect from a browser,
and you can embed it in your own application.

[Try the editor in your browser](https://jwmcglynn.github.io/donner-editor/)

## Why Donner

- **Editor**: Move, resize, and rotate shapes, draw paths with the pen tool, and edit text using
  real fonts. There are layers and undo, and the XML source sits next to the canvas: change one and
  the other follows. You're always editing the SVG file itself, on the desktop or in the browser.
- **Animation**: `<animate>`, `<set>`, `<animateTransform>`, and `<animateMotion>` work by default,
  and your application controls the clock. You can play animations and try out pointer events in the
  editor's Preview mode, or export an animated GIF from the command line.
- **Rendering**: Donner supports SVG 2 with CSS3 styling, including gradients, patterns, markers,
  masks, clipping, and all 17 filter primitives. CI checks the results against the resvg test suite.
- **CPU or GPU**: Both renderers share one API.
