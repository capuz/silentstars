---
repo: "aminya/project_options"
name: "project_options"
description: "A general-purpose CMake library that provides functions that improve the CMake experience following the best practices."
readmeQualityOk: true
url: "https://github.com/aminya/project_options"
homepage: "https://aminya.github.io/project_options/"
language: "CMake"
languages: ["CMake"]
languagePcts: [98]
topics: ["cmake", "cpp", "cmake-modules", "cmake-template", "starter", "c", "conan", "vcpkg", "clang-tidy", "cppcheck"]
stars: 378
forks: 55
openIssues: 29
closedIssues: 61
watchers: 8
contributors: 23
recentReleases: 0
createdAt: "2021-09-22T00:11:30Z"
lastCommitAt: "2026-12-28T14:27:56Z"
lastReleaseAt: "2021-11-22T20:29:54Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "funded"]
healthScore: 86
undervaluedScore: 37
maintainers: ["aminya", "FeignClaims", "mbenlioglu"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b6c42e960ae759f50dfecd0bdbf5246084bc4ec793e7fdfbd342a13ba8c28fd/aminya/project_options"
fundingLinks: ["GITHUB:https://github.com/aminya", "POLAR:https://polar.sh/aminya", "PATREON:https://patreon.com/aminya"]
discussionCount: 3
---

# project_options

A general-purpose CMake library that provides functions that improve the
CMake experience following the best practices.

## Features

-   `project_options`:
    -   compiler warnings,
    -   compiler optimizations (intraprocedural, native),
    -   caching (ccache, sccache),
    -   sanitizers,
    -   static code analyzers (clang-tidy, cppcheck, visual studio,
        include-what-you-use),
    -   document generation (doxygen),
    -   test coverage analysis,
    -   precompiled headers,
    -   build time measurement,
    -   unity builds
    -   using custom linkers (e.g. lld)
-   `package_project`: automatic packaging/installation of the project
    for seamless usage via find_package/target_link through CMake's
    FetchContent, vcpkg, etc.
