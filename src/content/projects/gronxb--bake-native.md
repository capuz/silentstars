---
repo: "gronxb/bake-native"
name: "bake-native"
description: "Cross-platform native UI framework that renders the first frame before JS boots — React or Octane + CSS for iOS, Android, macOS, Windows, and Web."
readmeQualityOk: true
url: "https://github.com/gronxb/bake-native"
homepage: "https://bake-native.com"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [37, 27]
topics: ["android", "cross-platform", "hermes", "ios", "macos", "react", "rust", "shadcn-ui", "tailwindcss", "web"]
stars: 29
forks: 1
openIssues: 18
closedIssues: 439
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-13T10:58:52Z"
lastCommitAt: "2026-12-27T14:42:25Z"
lastReleaseAt: "2026-12-14T19:34:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 50
maintainers: ["gronxb"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb38c44cd2a052238f5d18accf84d36c6143cd9e72bcd5364e198875d340344a/gronxb/bake-native"
---

Cross-platform native UI framework that renders the first frame before JS boots — React or Octane + CSS for iOS, Android, macOS, Windows, and Web.

## Cold start on a real device

Recorded on a physical **iPhone 12** (iOS 26.6.1, Release) running the same Norrow shop with heavy startup JavaScript (a 10 MiB catalog of 12,580 products and a startup search index). BakeNative draws its build-time `frame.baked` first screen before Hermes finishes booting.

## Run the same screen on five platforms

Use Node.js 22.22.2 or newer. The platform toolchain includes `hermesc` and `bake-css-lint`; see [native setup](https://bake-native.com/docs/installation#native-tools) for overrides and platform prerequisites.

Choose React or Octane and a starter (`blank`, `tabs` or `shadcn`). Keep all five platforms selected.

```sh
pnpm create bake-app my-app
cd my-app
pnpm install
pnpm bake check
pnpm bake build
```

[Quick start](https://bake-native.com/docs/quick-start) includes commands for npm, pnpm, Yarn and Bun.

Each target gets a bundle in `dist/`. Edit one component and try the same interaction on another platform.
