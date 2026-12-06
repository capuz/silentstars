---
repo: "WGCodings/Pea"
name: "Pea"
description: "The Pea, a UCI compliant chess engine written in Rust with a NNUE trained from scratch."
readmeQualityOk: true
url: "https://github.com/WGCodings/Pea"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-02-11T14:30:23Z"
lastCommitAt: "2026-12-06T12:25:50Z"
lastReleaseAt: "2026-08-09T16:21:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 67
maintainers: ["WGCodings"]
openGraphImageUrl: "https://opengraph.githubassets.com/70b847a11bcd793f66aa5000921992a4bf11a5359cd83f51547f70243c15f3d3/WGCodings/Pea"
---

# Pea

*A UCI chess engine written in Rust*

---

## About

This project started as a way to get familiar with Rust around two years go and then, as these things tend to go, the hobby got a little bit out of hand.
This is currently my third attempt to make a chess engine and again I should've done a lot of things differently, but I think it is at a stage where it is release worthy.

Move generation and board representation are handled by the [shakmaty][shakmaty] library. 
As a Rust beginner, I wanted to focus on search and evaluation first rather than getting bogged down in the details of legal move generation. 
Writing my own move generator is on the roadmap and maybe the start of my fourth attempt to make an engine?
Also I'm totally not familiar with SIMD logics so the fast(er) inference code you will see is copied and rewritten
from better engines like [Akimbo][Akimbo] and [Viridithas][Viridithas].
