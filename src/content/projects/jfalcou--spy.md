---
repo: "jfalcou/spy"
name: "spy"
description: "SPY - C++ Information Broker"
readmeQualityOk: true
url: "https://github.com/jfalcou/spy"
homepage: "https://jfalcou.github.io/spy/"
language: "C++"
languages: ["C++", "CMake"]
languagePcts: [70, 27]
topics: ["predef", "concepts", "constexpr", "cpp20", "configuration", "cpp", "cpp-library"]
stars: 168
forks: 12
openIssues: 0
closedIssues: 59
watchers: 10
contributors: 4
recentReleases: 1
createdAt: "2018-05-03T19:27:00Z"
lastCommitAt: "2026-12-17T10:21:31Z"
lastReleaseAt: "2026-12-17T10:26:25Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 97
undervaluedScore: 46
maintainers: ["jfalcou", "minato-sendo[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/235e87c4b017ff1847c66890776c4447f110ff887293dd08fcf5747d31d45b55/jfalcou/spy"
---

# SPY: C++ Information Broker

## Purpose

**SPY** is a C++20 library that detects the operating system, the architecture, the compiler, the standard libraries, and the SIMD instruction set of a build. Each property is a `constexpr` object, which can be tested with `if constexpr` instead of the predefined macros of each compiler.

## Quick Start

```cpp
#include <spy/spy.hpp>
#include <iostream>

int main()
{
  // Compiler
  if constexpr( spy::compiler == spy::clang_ )
  {
    std::cout << "Compiled with clang " << spy::compiler.version << "\n";
  }

  // Architecture
  if constexpr( spy::architecture == spy::amd64_ )
  {
    std::cout << "Compiled for x86-64\n";
  }

  // SIMD instruction set, AVX2 or a higher one
  if constexpr( spy::simd_instruction_set >= spy::avx2_ )
  {
    std::cout << "Compiled with AVX2 or a higher set\n";
  }
}
```
