---
repo: "push-based/vite-plugin-ngp"
name: "vite-plugin-ngp"
description: "Vite plugin that compiles Angular with ngp, Angular's hybrid Rust/TypeScript preprocessor"
readmeQualityOk: true
url: "https://github.com/push-based/vite-plugin-ngp"
homepage: "https://push-based.github.io/vite-plugin-ngp/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [46, 42]
topics: ["angular", "hmr", "ngp", "ssr", "vite", "vite-plugin"]
stars: 12
forks: 2
openIssues: 25
closedIssues: 73
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-10-16T19:08:53Z"
lastCommitAt: "2026-12-04T04:37:52Z"
lastReleaseAt: "2026-12-02T13:17:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 58
maintainers: ["ChristopherPHolder", "pushbased-bot[bot]", "GreedyA1"]
openGraphImageUrl: "https://opengraph.githubassets.com/452fa5b037ee9b89039deb2fd7084aa1f7af5d8e77add815ff05d04bd1dbae6b/push-based/vite-plugin-ngp"
---

# vite-plugin-ngp

**vite-plugin-ngp** lets Vite compile Angular one module at a time, with ngp, the Rust-and-TypeScript preprocessor Angular merged on 8 October 2026. Vite owns the module graph and asks for each file when the browser needs it. No whole-program compile runs first, unlike `ng serve` or Analog.

**Docs: https://push-based.github.io/vite-plugin-ngp/**

## Why it exists

Every Angular dev server today is built on ngc, which can't compile one file until it has built a TypeScript program for the whole project. So the tools work around Vite instead of with it. `ng serve` uses Vite only to serve esbuild's output. Analog compiles the whole program up front and ignores the code Vite passes to its transform. That's where slow cold starts and whole-program recompiles on every edit come from.
