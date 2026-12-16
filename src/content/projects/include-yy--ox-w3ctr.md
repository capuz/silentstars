---
repo: "include-yy/ox-w3ctr"
name: "ox-w3ctr"
description: "org export backend for W3C TR style"
readmeQualityOk: true
url: "https://github.com/include-yy/ox-w3ctr"
homepage: "https://egh0bww1.com/posts/2024-12-14-55-org-mode-syntax/"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [94]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2024-03-28T16:33:08Z"
lastCommitAt: "2026-12-16T14:42:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 69
maintainers: ["include-yy"]
openGraphImageUrl: "https://opengraph.githubassets.com/689fa857417c3a7830d36f941e36591617cc0439442b6f669b02752d2db8c4a5/include-yy/ox-w3ctr"
---

# ox-w3ctr — Org export backend for W3C TR CSS style

Based on Org-mode's `ox-html.el` and the CSS of W3C Technical Report [tr-design](https://github.com/w3c/tr-design)'s `base.css`.

## Status

| Emacs Version      |       30.1 |       31.1 |  32.1 |
| ------------------ | ---------: | ---------: | ----: |
| Package Version    |        0.2 |        0.3 |   0.4 |
| Emacs Release Date | 2025-02-23 | 2026-08-24 | 2027? |

The Emacs Version and Emacs Release Date rows are release milestones:
each package version corresponds to the release time of the Emacs
version in its column, not to a minimum supported Emacs version.  The
development branch requires Emacs 32.0.50; see the [package header](https://github.com/include-yy/ox-w3ctr/blob/HEAD/ox-w3ctr.el)
for the current requirement.

The mainline refactoring from `ox-html` is complete and the package is
already largely usable; remaining work is incremental refinement toward
version 0.4, which I plan to release when Emacs 32.1 comes out.

When version 0.4 is released, the package should no longer introduce
breaking changes, and Emacs 32.1 will be the minimum supported
version. In a sense, 0.4 will be the first official release.
