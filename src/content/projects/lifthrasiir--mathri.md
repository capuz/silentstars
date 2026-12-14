---
repo: "lifthrasiir/mathri"
name: "mathri"
description: "Mathri: Lean-verified mathematical library with tunable trade-offs"
readmeQualityOk: true
url: "https://github.com/lifthrasiir/mathri"
language: "Lean"
languages: ["Lean", "C"]
languagePcts: [75, 24]
topics: ["correctly-rounded", "lean", "libm"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T05:28:09Z"
lastCommitAt: "2026-12-14T10:02:29Z"
lastReleaseAt: "2026-12-11T11:28:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: ["lifthrasiir"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf1393931ceb1b4a20d15104e2f7c4869eec06563b28d1797cc62886c9e88c0b/lifthrasiir/mathri"
---

# 🏮 Mathri: Festive Mathematical Library 🎆

**Mathri** is a mathematical library (libm) designed for the verifiable correctness and maximal applicability. In the current iteration, Mathri aims to provide [Lean](https://lean-lang.org/)-verified implementations of elementary functions with different speed-precision trade-offs.

The name "mathri" is named after _[matsuri](https://en.wikipedia.org/wiki/Japanese_festivals)_ and is a parody of [inari](https://github.com/unageek/inari), a Rust **in**terval **ari**thmetic library named after _[Inari](https://en.wikipedia.org/wiki/Inari\_%C5%8Ckami)_. What a terrible pun---sorry.

## Usage

```c
#include "mathri.h"

        float mathri_sinf_p3(float x);
//                   ---- --
//                    |    |
//    Function name --+    +------ Logarithmic precision, ±2^3 ulps & correctly rounded here
//                    |    |
//                    |    |  +--- Lane count, if vectorized
//                   _|__ _| _|_
mathri_f32x16 mathri_sinf_cr_x16(mathri_f32x16 x);
```

Naming rules:
