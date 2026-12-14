---
repo: "FREAK-lang-dev/Freak-lang"
name: "Freak-lang"
description: "FREAK is a compiled, statically-typed systems language with a syntax inspired by visual novels, anime, and the kind of programming that only makes sense at 3am."
readmeQualityOk: true
url: "https://github.com/FREAK-lang-dev/Freak-lang"
homepage: "https://freaklang.dev"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [58, 33]
topics: ["ahead-of-time-compilation", "compiler", "systems-programming", "programming-language"]
stars: 7
forks: 0
openIssues: 86
closedIssues: 55
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-03T11:33:04Z"
lastCommitAt: "2026-12-14T08:33:02Z"
lastReleaseAt: "2026-04-28T20:39:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 58
maintainers: ["OttoApocalypse69"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b6b83368d139c0fdcde9e1b4b1da78f04c1a521a74f54f1e111fbd165d08885/FREAK-lang-dev/Freak-lang"
discussionCount: 1
---

**A programming language written by someone who has watched too much anime**
and not enough sleep, but somehow it compiles.

---

## What is FREAK?

FREAK is a compiled, statically-typed systems language with a syntax inspired by visual novels, anime, and the kind of programming that only makes sense at 3am.

It compiles to native binaries via LLVM (or C — your choice). It has a Phase-1 borrow checker behind `--strict-borrow`. It has a package manager called **Hangar** and preserves the **COCKPIT** UI source preview for Maverick. And every variable is called `pilot` because you are always on a mission.

```rust
pilot name = "Takeru"
pilot power = 9001

task greet(name: word) -> void {
    say "Hello, {name}! Your power level is {power}."
}

greet(name)
```

That's it. That's the whole vibe.

---

Release 0.16.0 "Afterburner": read the [release notes](https://github.com/FREAK-lang-dev/Freak-lang/blob/HEAD/docs/releases/v0.16.0.md). Upgrading from 0.14.2? Read the [0.15.0 breaking changes](https://github.com/FREAK-lang-dev/Freak-lang/blob/HEAD/docs/releases/v0.15.0.md#breaking-changes) first.
