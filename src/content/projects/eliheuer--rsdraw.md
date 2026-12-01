---
repo: "eliheuer/rsdraw"
name: "rsdraw"
description: "An infinite canvas whiteboard in Rust on the Linebender stack"
readmeQualityOk: true
url: "https://github.com/eliheuer/rsdraw"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-01T02:40:53Z"
lastCommitAt: "2026-12-01T21:44:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 22
maintainers: ["eliheuer"]
openGraphImageUrl: "https://opengraph.githubassets.com/dc17ca9e2c3e2fc5c53e2463f04350fd146276e14d12994ec174ec836a1c94c1/eliheuer/rsdraw"
---

# rsdraw

rsdraw is an infinite canvas whiteboard written in Rust.
It uses the [Linebender](https://linebender.org) stack: Xilem and Masonry for the window, Vello for rendering, Kurbo and Peniko for geometry and paint, and Parley for text.

[Open the whiteboard](https://elih.net/rsdraw/)

rsdraw is an independent project inspired by tldraw. It defines its toolbar icons in Rust
and uses its own renderer.
The [provenance notes](https://github.com/eliheuer/rsdraw/blob/HEAD/docs/provenance.md) trace the bundled fonts and freehand drawing method.

## Status

Version 0.1 has these features:

- Tools: select, hand, draw, eraser, arrow, text, note, 20 geometric shapes, line, highlight, frame and laser.
- Selection: move, resize, rotate, brush selection, duplicate, drawing order, copy and paste.
- Styles: 12 colors, opacity, 5 fills, 4 dash styles, 4 sizes, 4 fonts, text alignment and 6 arrowheads.
- Arrow endpoints attach to geometric shapes, notes, text and frame edges, and follow edits to their targets.
- Pages, undo and redo, zoom, a dot grid, a light theme and a dark theme.
- Files: open and save `.rsdraw` files (JSON), and export a PNG image.
