---
repo: "marcgardent/openclare"
name: "openclare"
description: "Field-aligned quad retopology engine in Rust, with a Blender add-on"
readmeQualityOk: true
url: "https://github.com/marcgardent/openclare"
homepage: "https://marcgardent.github.io/openclare/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [56, 37]
topics: ["3dtools", "blender-addon", "infographic", "retopology"]
stars: 40
forks: 5
openIssues: 47
closedIssues: 129
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-10-11T13:28:58Z"
lastCommitAt: "2026-12-21T14:41:23Z"
lastReleaseAt: "2026-12-19T21:55:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 45
maintainers: ["marcgardent"]
openGraphImageUrl: "https://opengraph.githubassets.com/528d68601d9f02209de0d1dd77071b5076eab1d07f4e1b3ff170e6fd31594868/marcgardent/openclare"
discussionCount: 2
---

# openclare

Automatic quad retopology for Blender: a mesh of triangles in, a mesh of quads out, its edges
following the shape. Open source, written in Rust. The aim: an open alternative to the commercial
remeshers, better than QuadriFlow, the one built into Blender.

**Try it** in the browser, with nothing to install: [openclare LITE](https://openclare.ludopant.com/try.html)
remeshes a `.blend`, an OBJ or an STL on your machine ([in French](https://openclare.ludopant.com/fr/try.html)).

## Three remeshers side by side

Each row at the same number of quads, asked of every remesher. The mark weighs
validity, alignment on the shape, the shape of the quads, the distance to the model, the
irregular vertices and the speed.

Every model, every remesher, in pictures: [docs/models](https://github.com/marcgardent/openclare/blob/HEAD/docs/models/README.md). The marks in
full: [SCORES.md](https://github.com/marcgardent/openclare/blob/HEAD/bench/results/SCORES.md).

## The Blender add-on

This is the Community edition of the add-on.
