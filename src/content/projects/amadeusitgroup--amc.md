---
repo: "AmadeusITGroup/amc"
name: "amc"
description: "Collection of high performance C++ containers that can be chosen as drop-in replacements for std::vector and std::set"
readmeQualityOk: true
url: "https://github.com/AmadeusITGroup/amc"
language: "C++"
languages: ["C++"]
languagePcts: [86]
topics: ["set", "vector", "cpp", "cpp11", "cpp17", "cpp-library", "cpp-header", "header-only", "fixedcapacityvector", "smallvector"]
stars: 38
forks: 7
openIssues: 3
closedIssues: 14
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2021-04-26T14:13:00Z"
lastCommitAt: "2026-12-16T09:07:55Z"
lastReleaseAt: "2022-10-02T17:54:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 88
undervaluedScore: 55
maintainers: ["sjanel"]
openGraphImageUrl: "https://opengraph.githubassets.com/1bfddad445e8d8ca380da74b67886120169b8af5fa20c7997dd8ab2f034ce40a/AmadeusITGroup/amc"
---

# amc - AMadeus (C++) Containers

Header-only C++ library of containers with the interface of `std::vector`, `std::set`, `std::unordered_map` and `std::unordered_set`, used instead of the standard ones in the Amadeus pricing and shopping engines. They are faster in two common cases:

- **Trivially relocatable elements**, which are most types (integers, pointers, structures of them, standard library types such as `std::unique_ptr` and `std::vector`, and the types which [declare it](https://github.com/AmadeusITGroup/amc/blob/HEAD/docs/containers.md#trivially-relocatable-types), such as a structure holding a `std::unique_ptr`): the containers move them in bulk with `memcpy`, `memmove` or `realloc` when they grow, insert or erase, instead of calling a move constructor and a destructor per element.
- **Small sizes**: up to a compile-time capacity `N`, the elements are stored in the container object itself, without any allocation.

The library needs C++11 (C++17 for `SmallSet` and the hash containers), and is tested up to C++23 with GCC, Clang, MSVC, clang-cl and Apple Clang. From C++20, it is also a [module](#c20-module): `import amc;`.
