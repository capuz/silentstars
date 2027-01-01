---
repo: "t28hub/auto-palette"
name: "auto-palette"
description: "🎨 Extract prominent color palettes from images. Available as a Rust library and CLI tool, with WebAssembly bindings."
readmeQualityOk: true
url: "https://github.com/t28hub/auto-palette"
homepage: "https://crates.io/crates/auto-palette"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["color", "color-extraction", "image", "palette", "rust", "wasm", "cli", "superpixel"]
stars: 30
forks: 5
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2024-03-31T14:47:00Z"
lastCommitAt: "2027-01-01T10:43:40Z"
lastReleaseAt: "2026-12-28T12:44:01Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 68
maintainers: ["t28hub", "dependabot[bot]", "maximillions-dev"]
openGraphImageUrl: "https://opengraph.githubassets.com/25e00169b1c7d35fa1605a82ba7ca1962bd6d5bb0a0cb0187ee3e608704cd8b4/t28hub/auto-palette"
fundingLinks: ["GITHUB:https://github.com/t28hub", "BUY_ME_A_COFFEE:https://buymeacoffee.com/t28.maki"]
---

# auto-palette

> 🎨 `auto-palette` extracts prominent color palettes from images. It is available as a Rust library and CLI tool, with WebAssembly bindings.

## Features

| Theme       | Color Palette                          |
|-------------|----------------------------------------|
| `(Default)` |    |
| `Colorful`  |  |
| `Vivid`     |        |
| `Muted`     |        |
| `Light`     |        |
| `Dark`      |          |

> **Note**
>
> Photo by <a href="https://unsplash.com/@laurahclugston?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Laura Clugston</a> on <a href="https://unsplash.com/photos/multi-colored-hot-air-balloon-pwW2iV9TZao?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>

* Extracts prominent colors, each with its position and pixel count.
* Selects colors by theme: `Colorful`, `Vivid`, `Muted`, `Light`, or `Dark`.
* Supports multiple extraction algorithms: `DBSCAN` (default), `DBSCAN++`, `KMeans`, `SLIC`, and `SNIC`.
* Converts colors to `RGB`, `HSL`, `CIE L*a*b*`, `Oklch`, and other color spaces.
