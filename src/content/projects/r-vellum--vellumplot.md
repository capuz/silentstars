---
repo: "r-vellum/vellumplot"
name: "vellumplot"
description: "A declarative, pipe-first grammar of graphics for R that compiles an inspectable spec into a vellum scene."
readmeQualityOk: true
url: "https://github.com/r-vellum/vellumplot"
homepage: "https://r-vellum.github.io/vellumplot/"
language: "R"
languages: ["R"]
languagePcts: [100]
topics: ["data-visualization", "dataviz", "ggplot2", "grammar-of-graphics", "plotting", "r", "rstats"]
stars: 15
forks: 0
openIssues: 6
closedIssues: 14
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-01T13:39:36Z"
lastCommitAt: "2026-12-17T21:54:58Z"
lastReleaseAt: "2026-07-27T07:46:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 45
maintainers: ["schochastics"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f3cfa8e850e26a8fdb065f6799ef922361137225c3a70c9dd5b4a97b1270d62/r-vellum/vellumplot"
---

# vellumplot <img src="https://raw.githubusercontent.com/r-vellum/vellumplot/HEAD/man/figures/logo.png" align="right" height="138" alt="" />

vellumplot is a declarative, pipe-first grammar of graphics built on the
[vellum](https://github.com/r-vellum/vellum) graphics backend. You
describe a plot as an inspectable, serializable *spec*; nothing is drawn
until the spec is compiled into a vellum scene and rendered.

Compiling walks a fixed pipeline: resolve encodings, train scales,
measure layout, compile guides, compile marks, emit a vellum scene. It
needs no graphics device, because vellum measures text itself. If you
already know ggplot2 the grammar will feel familiar; the difference is
that the compiled scene is kept around afterwards, and a lot follows
from that.

### What is different here

Most of the following exists somewhere in R already. Having it in one
grammar, from one spec, is the unusual part.
