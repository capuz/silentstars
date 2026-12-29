---
repo: "kostya/index-c"
name: "index-c"
description: "A single-file, self-contained stress test for C compilers and optimizers."
readmeQualityOk: true
url: "https://github.com/kostya/index-c"
language: "C"
languages: ["C"]
languagePcts: [74]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-20T02:53:01Z"
lastCommitAt: "2026-12-29T13:39:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 33
maintainers: ["kostya"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0ecd15ff18fe76afe7d29efe427516cb29abc0a2f8f09c4cc780f339bc9c580/kostya/index-c"
---

# C Stress Test

An amalgamated, simplified version of the [LangArena](https://github.com/kostya/LangArena)
suite for the C language.

LangArena is a collection of 50 real-world-inspired tasks: JSON, Base64, CSV,
neural networks, compression, maze A*, graph algorithms, sorting, hashing,
interpreters, parallel matmul, and more.

The file (index.c) serves three purposes at once:

- **Compiler stress test** - a single ~500 KB translation unit exercises the
  front end, optimizer, and back end.
- **Runtime benchmark** - each test runs for roughly a second, so the total
  runtime is around 52 seconds on my hardware.
- **Correctness verifier** - every test checks its result against a checksum.
  If any test fails, the program exits with code 1.

Fully "all in": no external dependencies beyond the standard libraries.

All parameters have been tuned for GCC 16 -O2. Timings may differ on other
hardware.

### Build and run:

    gcc index.c -O3 -lm -lpthread -o ./index
    ./index

### Fast run, only test checksums

    TEST=1 ./index

### Source includes:

* https://github.com/DaveGamble/cJSON
  MIT License (Copyright (c) 2009-2017 Dave Gamble and cJSON contributors)
