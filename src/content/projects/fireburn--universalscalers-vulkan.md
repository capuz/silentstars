---
repo: "FireBurn/UniversalScalers-Vulkan"
name: "UniversalScalers-Vulkan"
description: "Reusable native-Vulkan FSR, analytical frame generation and Ray Regeneration"
readmeQualityOk: true
url: "https://github.com/FireBurn/UniversalScalers-Vulkan"
language: "C"
languages: ["C", "C++"]
languagePcts: [52, 42]
stars: 8
forks: 12
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-26T01:39:37Z"
lastCommitAt: "2026-12-28T14:38:48Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 76
undervaluedScore: 51
maintainers: ["FireBurn", "iannitram", "ijdf"]
openGraphImageUrl: "https://opengraph.githubassets.com/715fe2addc660160506f96eda5c79c0439e180d52913f465a732990a3dfbf183/FireBurn/UniversalScalers-Vulkan"
---

# UniversalScalers-Vulkan

Upscaling, frame generation and DLSS 5 for Vulkan games, on any vendor's graphics card, behind one C interface.

1. [What is in it](#what-is-in-it)
2. [Quick start](#quick-start)
3. [Getting the vendors' files](#getting-the-vendors-files)
4. [Which cards run what](#which-cards-run-what)
5. [Replacing the library inside a game](#replacing-the-library-inside-a-game)
6. [Reference](#reference)

More: [integration guide](https://github.com/FireBurn/UniversalScalers-Vulkan/blob/HEAD/INTEGRATION_GUIDE.md) for adding it to a game, [Rust crates](https://github.com/FireBurn/UniversalScalers-Vulkan/blob/HEAD/rust/README.md), [where each part comes from](https://github.com/FireBurn/UniversalScalers-Vulkan/blob/HEAD/UPSTREAM.md), [licences](https://github.com/FireBurn/UniversalScalers-Vulkan/blob/HEAD/NOTICE.md).

## What is in it

"Built in" works straight away. "Fetched" needs the vendor's own files, which we may not ship: [`usvk-setup`](#getting-the-vendors-files) downloads and converts them.
