---
repo: "DNA-inc/tv-tools"
name: "tv-tools"
description: "A set of tools to simplify development for JavaScript based SmartTVs"
readmeQualityOk: true
url: "https://github.com/DNA-inc/tv-tools"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2025-02-24T10:47:32Z"
lastCommitAt: "2026-12-28T14:31:50Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 32
maintainers: ["salik1992", "davidrielo", "chrwcdna"]
openGraphImageUrl: "https://opengraph.githubassets.com/e0c45f0144cd263f6178e53b61918c262c27565f80b4029bd1234179fd84aeac/DNA-inc/tv-tools"
discussionCount: 0
---

# TV Tools

This repository contains the code for the tools to simplify development of applications
that are targeted for televisions, set-top-boxes and other devices being controlled
primarily by directional navigation.

> **Warning**
>
> This package is currently under active development and there may be breaking changes

**Full documentation in [WIKI](https://github.com/DNA-inc/tv-tools/wiki)**

## Which UI library does it use?

This is the most important question for you if you are considering using this library.
The core is written in VanillaTS as no matter what UI rendering library you use,
the UX should be the same, the lists should scroll the same, the focus should move
the same direction, etc.

The other part is then a slim layer connecting the core to the rendering library.
Currently supported library is **React**, but it should be able to work with
other popular ones like **Vue.js** or **SolidJS** or even **VanillaJS**.

## Do I need to use the whole package or can I pick parts?

There is a dependency in the structure. So if you want to use certain part, you
will need to use also parts that it depends on.
