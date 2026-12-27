---
repo: "Pensive-Software/Tarkka"
name: "Tarkka"
description: "Your new review-focused IDE"
readmeQualityOk: true
url: "https://github.com/Pensive-Software/Tarkka"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-09T08:16:22Z"
lastCommitAt: "2026-12-27T18:03:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 52
maintainers: ["inglettronald", "Soopyboo32", "Kathund"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c6105e3feaa48421bc4aedb0bc935b666bdb548d9c30365a59518e28d3b4bea/Pensive-Software/Tarkka"
---

# Tarkka

A code editor and Git client for people who spend their day reading code. Written in Rust with [GPUI](https://www.gpui.rs).

Tarkka is in early development, and there's nothing to download yet.

## Why

Most of our day as engineers goes to reading and judging code. We review a branch, check what an agent changed in its worktree, or trace a function back through its history. The tools we have each get part of that right.

IntelliJ comes closest. Its index understands the code, it maps old commits onto the current checkout, and its Git tools are the best I've used. It's also slow. Indexing is meant to run in the background, but the indexing is heavy - with no tuning options - and somehow stalls the main thread. Switch branches or worktrees, and you're starting all over.

Zed is fast and never makes you wait. Its Git support is thin, though, and code navigation stops the moment you open an old commit. History turns into plain text.

Agent apps show their changes as a flat diff. From there you can't jump to a definition, find a function's callers or see how a file got this way.
