---
repo: "Wyzer-Lang/wyzer"
name: "wyzer"
description: "The Wyzer Programming Language"
readmeQualityOk: true
url: "https://github.com/Wyzer-Lang/wyzer"
homepage: "https://wyzer-lang.vercel.app/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["compiler", "language", "wyzer"]
stars: 259
forks: 10
openIssues: 1
closedIssues: 3
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2025-04-13T06:49:38Z"
lastCommitAt: "2026-12-05T12:29:21Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 89
undervaluedScore: 24
maintainers: ["atixwasfound", "medhansh5", "michaelkofron"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d8c983a906fc2a21b586e02b00751a4abfca0cc7486647b9d55989a540c93b8/Wyzer-Lang/wyzer"
---

# REWRITE BRANCH
Wyzer will undergo with it's 3rd rewrite with a newer memory model

## The Wyzer Programming Language
Wyzer is a statically typed, compiled, resource-oriented programming language with integrated distributed safety via choreographic programming and SORM.

## SORM
Static Ownership Resolution Model (SORM) is a memory model that is used in Wyzer to provide memory safety and distributed deadlock safety. Now what is SORM? SORM is a region-based memory management model. Under this every value basically is allocated inside a specific memory region owned by a single parent object, which allows the entire region to be freed in a single step when the owner is destroyed. By using automated static placement rules alongside minimal annotations for shared sibling values, SORM should gurantee memory safety at compile time while eliminating runtime overhead of a garbage collector or reference counting.
