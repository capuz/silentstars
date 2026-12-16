---
repo: "MutopiaProject/MutopiaProject"
name: "MutopiaProject"
description: "Free sheet music"
readmeQualityOk: true
url: "https://github.com/MutopiaProject/MutopiaProject"
homepage: "http://www.mutopiaproject.org/"
language: "LilyPond"
languages: ["LilyPond"]
languagePcts: [94]
topics: ["lilypond", "music", "typesetting", "midi"]
stars: 322
forks: 147
openIssues: 27
closedIssues: 213
watchers: 21
contributors: 66
recentReleases: 0
createdAt: "2011-10-04T16:13:07Z"
lastCommitAt: "2026-12-16T01:06:47Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 42
maintainers: ["yzhou216", "fedelibre", "takieszti91"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec42c1b1714eea18bfdeefa6ea72f3d23b577a16d68d64b96000df1efbfd478d/MutopiaProject/MutopiaProject"
---

# The Mutopia Project

The Mutopia Project offers sheet music based on editions in the public domain.
Volunteers typeset the music with [LilyPond](https://lilypond.org/), and the
whole archive is free to download from
[mutopiaproject.org](https://www.mutopiaproject.org/).

This repository holds the LilyPond source of every piece.  The manual in `doc/`
covers contributing, engraving, the development environment, and the layout of
the repository.  `make --directory=doc` builds it into `doc/build/` as Info and
HTML with makeinfo from GNU Texinfo, and `make --directory=doc pdf` builds a PDF
with TeX.  Alternatively, `nix build .#manual` builds all three with Nix, which
provides the dependencies.
