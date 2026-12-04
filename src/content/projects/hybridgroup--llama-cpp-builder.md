---
repo: "hybridgroup/llama-cpp-builder"
name: "llama-cpp-builder"
description: "Prebuilt binaries of llama.cpp libraries and executables for Linux with CUDA or Vulkan, Linux arm64 with CPU, Vulkan, or OpenCL, and WebAssembly. Used by yzma."
readmeQualityOk: true
url: "https://github.com/hybridgroup/llama-cpp-builder"
homepage: "https://yzma.ai"
language: "C++"
languages: ["C++"]
languagePcts: [89]
topics: ["cuda", "llama-cpp", "opencl", "vulkan", "wasm", "yzma"]
stars: 15
forks: 2
openIssues: 2
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2025-10-16T19:37:21Z"
lastCommitAt: "2026-12-04T20:30:11Z"
lastReleaseAt: "2025-10-20T20:45:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 65
maintainers: ["github-actions[bot]", "deadprogram"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9bf78eef0464425a614b6e9ea74e8b4f19baab55d7fc5295bad6a6600b4e895/hybridgroup/llama-cpp-builder"
---

# llama.cpp Builder

## Prebuilt binaries for the platforms that the normal builds leave out

This repo builds binary versions of `llama.cpp` libraries and executables for architectures that are not already part of the normal builds: Linux with CUDA or Vulkan, Windows CUDA for older drivers, Linux arm64 with CPU, Vulkan, or OpenCL, and WebAssembly for a browser.

New releases are built automatically, and `llama.cpp` is checked twice per hour. A tagged
release such as `v0.4.0` is built first, and only until it is here, so a nightly build
published minutes later cannot take its place. Everything else builds the newest nightly.
The Build workflow also takes a `tag` to run by hand, which builds that tag whatever the
release pages say.

Used by [yzma](https://github.com/hybridgroup/yzma) installer. yzma lets you write Go applications that directly integrate the latest `llama.cpp` libraries.

## CUDA

Currently supported CUDA build configurations:
