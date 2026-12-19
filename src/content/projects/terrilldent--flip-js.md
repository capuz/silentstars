---
repo: "terrilldent/flip.js"
name: "flip.js"
description: "Mobile first, flat style JavaScript Page Flip Library"
readmeQualityOk: true
url: "https://github.com/terrilldent/flip.js"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["javascript", "page-animation", "page-flip", "book-animation", "transition"]
stars: 41
forks: 6
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2013-11-16T15:08:17Z"
lastCommitAt: "2026-12-19T16:46:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 90
undervaluedScore: 29
maintainers: ["terrilldent"]
openGraphImageUrl: "https://opengraph.githubassets.com/01ad0f9d73dbc585c8ee6f72f6fbf1ba750c8224bd3367bebbcb0c1ab15aac4c/terrilldent/flip.js"
---

flip.js
=======

Mobile first, flat style JavaScript Page Flip Library. Cross browser support, and works on most desktop browsers.

This library creates a page folding effect using a flat visual style. No curling effects are used, and shadows are kept to a minimum. 

Examples
--------

- [Apollo photo book](https://github.com/terrilldent/flip.js/blob/HEAD/examples/basic-book/) uses `flip.basic()` and static HTML.
- [Programmatic book](https://github.com/terrilldent/flip.js/blob/HEAD/examples/programmatic/) uses `flip.init()`, `flip.page.create()`, `push()`, `pop()`, and `close()`.
- [Edge case playground](https://github.com/terrilldent/flip.js/blob/HEAD/examples/edge-cases/) includes five seeded pages, form controls, and dynamically added pages.

Basic Example
-----------

First import the CSS and JS files from the '/dist' directory into your project.

The easiest way to get started is by calling `flip.basic(element)`. It expects the provided element to have a single child containing all the pages in the book, as in the example below.
