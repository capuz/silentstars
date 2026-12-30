---
repo: "sanderlingbrowser/sanderling"
name: "sanderling"
description: "A quick little browser, built in Rust, with its own JavaScript engine and WebGL. Blocks ads and runs Chromium extensions. Early preview for Windows, macOS and Linux."
readmeQualityOk: true
url: "https://github.com/sanderlingbrowser/sanderling"
homepage: "https://sanderlingbrowser.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["browser", "rust", "sanderling", "servo", "web"]
stars: 119
forks: 2
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-25T02:13:09Z"
lastCommitAt: "2026-12-30T06:33:58Z"
lastReleaseAt: "2026-12-30T07:16:02Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 81
undervaluedScore: 35
maintainers: ["claude", "rmerket"]
openGraphImageUrl: "https://opengraph.githubassets.com/25b71912c7c7cfc3406c5a597b295fc2670ae6963d374895d929ccd1961f57bf/sanderlingbrowser/sanderling"
discussionCount: 1
---

Most new browsers are Chromium with a different coat of paint. Sanderling is not. It is 100% Rust, on the [Servo](https://servo.org/) engine, and where the parts that make a browser quick were missing or written in C++, we built our own.

> **Warning**
>
> **This is an early preview, not for banking, passwords or anything private yet.** Nobody outside the project has reviewed its security, and the sandbox for web pages is new.

## Our engines

**JavaScript, in Rust.** Our engine grew from the open source [j8](https://github.com/0x00-Community/j8). It reads large scripts on several processor cores at once, turns the functions a page uses most into machine code, for WebAssembly too, and moves objects together in memory so that a page left open can give memory back. It runs GitHub, big news sites and whole ad blockers.

**WebGL, in Rust.** 3D pages draw through our own WebGL, built on [wgpu](https://wgpu.rs/): Vulkan on Windows and Linux, Metal on the Mac. While the graphics card draws one picture, the page is already preparing the next. In our tests it runs a ride through a whole 3D city.
