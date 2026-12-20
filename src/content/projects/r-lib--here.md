---
repo: "r-lib/here"
name: "here"
description: "A simpler way to find your files"
readmeQualityOk: true
url: "https://github.com/r-lib/here"
homepage: "https://here.r-lib.org/"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["r", "project"]
stars: 437
forks: 44
openIssues: 16
closedIssues: 64
watchers: 6
contributors: 33
recentReleases: 0
createdAt: "2016-07-19T14:47:19Z"
lastCommitAt: "2026-12-20T14:57:19Z"
lastReleaseAt: "2025-09-17T02:08:31Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 89
undervaluedScore: 37
maintainers: ["krlmlr", "github-actions[bot]", "jeroenjanssens"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a670e149ffcd7735c285a2d7c23a7f5fe3b0da6ef3367429d374732f68b343e/r-lib/here"
---

# here

The goal of the here package is to enable easy file referencing in [project-oriented workflows](https://rstats.wtf/projects.html).
In contrast to using [`setwd()`](https://rdrr.io/r/base/getwd.html), which is fragile and dependent on the way you organize your files,
here uses the top-level directory of a project to easily build paths to files.

## Goals and non-goals

here aims to:

- Build paths from the top-level directory of your project,
  as a drop-in replacement for [`file.path()`](https://rdrr.io/r/base/file.path.html).
- Let each script or report declare its own location with [`i_am()`](https://here.r-lib.org/reference/i_am.html),
  so that running it from outside the project fails with a descriptive message instead of reading the wrong file.
- Explain how it arrived at a project root, with [`dr_here()`](https://here.r-lib.org/reference/dr_here.html).
- Stay a thin layer over rprojroot, its only dependency.

It is explicitly not trying to:
