---
repo: "tombelieber/sd-gundam-studio"
name: "sd-gundam-studio"
description: "SD Gundam Studio · An unofficial Strike Freedom fan project built with Astra 6.3. Explore the 3D viewer, parts workshop and wing studio. WIP."
readmeQualityOk: true
url: "https://github.com/tombelieber/sd-gundam-studio"
homepage: "https://sd-gundam-studio.tomtang3.ai"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["animation", "threejs", "webgl", "3d-viewer", "gundam", "javascript", "pwa", "webgl2"]
stars: 7
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-12T18:45:04Z"
lastCommitAt: "2026-12-18T22:26:06Z"
lastReleaseAt: "2026-12-12T19:23:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 53
maintainers: ["tombelieber"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc950d874b761af665a0dadce5bdaa9e38f0838a986c807dd6c15afe291810d7/tombelieber/sd-gundam-studio"
---

&#11088; <em>Star this repo if you’ve ever started a weekend 3D experiment and accidentally built an entire studio around it.</em>

---

## From a whole scene to a single part

I wanted to build a Gundam. Then I spent my time building a studio just to watch Strike Freedom spread its wings. Making this with Astra 6.3 has been ridiculously fun.

Open the [interactive studio](https://sd-gundam-studio.tomtang3.ai/), press **Play**, then switch to **Parts** or **Wings**. Use **繁中** to switch between US English and Hong Kong Chinese, or **⋯** for install and theme options. No login — once a view finishes loading, you can revisit it offline while your browser retains the cache.

The repository contains frontend code and a standalone example. The hosted viewer loads model data in your browser; Blender source files stay private.

[Read the full build notes on tomtang3.ai →](https://tomtang3.ai/blog/sd-gundam-studio/)

---

## Try the motion clock without the model

With Node 22.18+ and npm, run the standalone Fold Study example directly from this checkout:

```sh
git clone https://github.com/tombelieber/sd-gundam-studio.git
cd sd-gundam-studio
npm ci
npm test
npm run build
```
