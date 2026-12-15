---
repo: "hypertidy/laridae"
name: "laridae"
description: "Triangulation with CGAL"
readmeQualityOk: true
url: "https://github.com/hypertidy/laridae"
homepage: "http://hypertidy.github.io/laridae/"
language: "C++"
languages: ["C++", "R"]
languagePcts: [51, 46]
topics: ["cgal", "c-plus-plus", "r", "vertices", "constrained-delaunay-triangulation"]
stars: 10
forks: 2
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2015-05-07T15:00:19Z"
lastCommitAt: "2026-12-15T10:08:27Z"
lastReleaseAt: "2026-12-12T13:08:58Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 93
undervaluedScore: 78
maintainers: ["mdsumner", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/154b04506d2bcd5d638ceec78dd71823b96371c332a198e0142dcd5e68ec4554/hypertidy/laridae"
---

# laridae

Constrained Delaunay triangulation and meshing for R with
[CGAL](https://www.cgal.org/) (the Computational Geometry Algorithms
Library): a persistent mesh handle you can edit and
refine, with the same vertices / segments / triangles contract as
[cdtr](https://github.com/hypertidy/cdtr).

laridae is the CGAL-backed member of the hypertidy meshing stack. cdtr is the
header-only, builds-anywhere baseline; laridae is the ceiling: everything
CGAL's 2D constrained triangulations and Mesh_2 can do, exposed in the same
shape so the backend is a choice, not a rewrite.
