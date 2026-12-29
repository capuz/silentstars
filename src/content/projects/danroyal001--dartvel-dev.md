---
repo: "Danroyal001/dartvel_dev"
name: "dartvel_dev"
description: "Flutter's Laravel: a batteries-included, AI-native, full-stack platform for building Flutter applications. https://dartvel.dev/"
readmeQualityOk: true
url: "https://github.com/Danroyal001/dartvel_dev"
homepage: "https://dartvel.dev/"
language: "Dart"
languages: ["Dart", "Rust"]
languagePcts: [70, 30]
topics: ["dart", "flutter", "fullstack", "backend", "cli", "cross-platform", "framework", "pwa", "ssr"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-08-28T20:48:46Z"
lastCommitAt: "2026-12-29T16:37:46Z"
lastReleaseAt: "2026-09-10T20:39:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 77
maintainers: ["Danroyal001"]
openGraphImageUrl: "https://opengraph.githubassets.com/84e5972ca2831a6ccfa76a98ce4e9b1579e418b5d584eec054100d85d78bbcd0/Danroyal001/dartvel_dev"
---

# Dartvel

https://dartvel.dev/

> **Flutter's Laravel.**
>
> A batteries-included, AI-native, full-stack platform for building Flutter applications.

---

## Status: read this first

Dartvel is released software: it is published on pub.dev and npm, and each
release is tagged on GitHub. Much of it is shipped. Some parts are partial or
only designed, and this section exists so you can tell the difference without
reading the source.

**[NEW_SPEC.md](https://github.com/Danroyal001/dartvel_dev/blob/HEAD/NEW_SPEC.md) is a design specification.** It describes where
Dartvel is going. Where the spec or this README disagrees with the code, the
code wins.

**Published**, and installable by pub, Homebrew, npm, apt, dnf, pacman, apk, AppImage and a tarball. See
[Getting Started](#-getting-started).

[dartvel.dev](https://dartvel.dev) is built with Dartvel, which is the reason
several of its worst bugs are fixed: Flutter's hash URLs silently sent every
deep link to `/`, the semantics tree was never built so no crawler and no
screen reader saw anything, and links tore the document down and rebuilt the
whole application instead of routing. None of those show up in a unit test.
