---
repo: "jalvesz/fast_math"
name: "fast_math"
description: "A fortran library of fast functions"
readmeQualityOk: true
url: "https://github.com/jalvesz/fast_math"
language: "Fortran"
languages: ["Fortran"]
languagePcts: [98]
topics: ["fortran", "fortran-package-manager", "fast", "math"]
stars: 27
forks: 1
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-08-22T08:11:34Z"
lastCommitAt: "2026-12-28T16:15:32Z"
lastReleaseAt: "2023-12-05T17:18:52Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 31
maintainers: ["jalvesz", "Copilot"]
openGraphImageUrl: "https://opengraph.githubassets.com/e388d8e24bf2b410c45a504e34df0e8858a08032081fbc8e1e441c04b6813e99/jalvesz/fast_math"
---

# Fortran Fast math
A collection of functions for fast number crunching using Fortran.

In order to get the maximum performance of this library, compile with "-O3 -march=native -flto" (or equivalent). Note: For the elemental functions, inlinement is key to extract maximum performance. It can be achieved either by use of the `-flto`(gcc)/`-ipo`(intel) flag or using the `include` mechanism.

# Building and testing with fpm

The compiler-specific profiles require fpm 0.14.0 or later. Select the profile
matching the compiler and operating system, for example:

```shell
fpm test --compiler gfortran --profile gfortran-linux
fpm test --compiler ifx --profile ifx-windows
fpm test --compiler flang --profile flang-macos
fpm test --compiler lfortran --profile lfortran-linux
fpm test --compiler nvfortran --profile nvfortran-ng-linux
```
