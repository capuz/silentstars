---
repo: "rapidfuzz/rapidfuzz-cpp"
name: "rapidfuzz-cpp"
description: "Rapid fuzzy string matching in C++ using various string metrics"
readmeQualityOk: true
url: "https://github.com/rapidfuzz/rapidfuzz-cpp"
homepage: "https://rapidfuzz.github.io/rapidfuzz-cpp"
language: "C++"
languages: ["C++"]
languagePcts: [99]
topics: ["cpp", "levenshtein", "string-matching", "string-similarity", "string-comparison"]
stars: 387
forks: 66
openIssues: 0
closedIssues: 46
watchers: 8
contributors: 25
recentReleases: 0
createdAt: "2020-04-13T05:16:31Z"
lastCommitAt: "2026-12-27T15:44:20Z"
lastReleaseAt: "2022-09-03T22:38:44Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 40
maintainers: ["maxbachmann", "ImagineNotChetng", "Chorispora"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/255237601/87cbed7b-813f-4089-87c1-3802c6673ac9"
fundingLinks: ["GITHUB:https://github.com/maxbachmann", "CUSTOM:https://www.paypal.com/donate/?hosted_button_id=VGWQBBD5CTWJU"]
discussionCount: 4
---

alt="Continuous Integration">
         alt="Documentation">
         alt="Sponsor">

---

## Why RapidFuzz

RapidFuzz is a header-only C++ library for comparing strings and finding the closest matches in large collections.

- **Many metrics:** Levenshtein, Damerau-Levenshtein, OSA, Indel, LCSseq, Hamming, Jaro and Jaro-Winkler, plus fuzzy ratios
- **Edit operations:** extract editops / opcodes to see exactly how two strings differ
- **Built for many comparisons:** cached scorers preprocess a string once and reuse it for every comparison
- **Fast:** algorithmic optimizations and SIMD
- **Easy to integrate:** header-only, C++11, no dependencies

This is the C++ library behind the [Python package](https://github.com/rapidfuzz/RapidFuzz), which adds batch functions and multithreading on top.

## Installation

RapidFuzz is a CMake project. The simplest way to use it is `FetchContent`:

```cmake
include(FetchContent)
FetchContent_Declare(rapidfuzz
  GIT_REPOSITORY https://github.com/rapidfuzz/rapidfuzz-cpp.git
  GIT_TAG v4.2.0)
FetchContent_MakeAvailable(rapidfuzz)

add_executable(foo main.cpp)
target_link_libraries(foo PRIVATE rapidfuzz::rapidfuzz)
```
