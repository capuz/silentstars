---
repo: "jamportz/OpenPBR-viewer"
name: "OpenPBR-viewer"
description: "An example implementation of OpenPBR in a WebGL pathtracer"
readmeQualityOk: true
url: "https://github.com/jamportz/OpenPBR-viewer"
language: "Wolfram Language"
languages: ["Wolfram Language"]
languagePcts: [91]
stars: 91
forks: 10
openIssues: 2
closedIssues: 0
watchers: 5
contributors: 3
recentReleases: 0
createdAt: "2023-12-31T22:27:58Z"
lastCommitAt: "2026-12-16T02:08:10Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["jamportz"]
openGraphImageUrl: "https://opengraph.githubassets.com/3db16e91f580b14b2b3175679929ce0d227f12130d7f572d8424b9f0a3891055/jamportz/OpenPBR-viewer"
---

# OpenPBR-viewer
An example implementation of the [OpenPBR Surface](https://github.com/AcademySoftwareFoundation/OpenPBR) shading model in a WebGL pathtracer and rasterizer. Includes support for the full OpenPBR v1.2 spec: coat darkening, thin-film iridescence, spectral dispersion, subsurface scattering, fuzz, and more.

Run the live app [here](https://jamportz.github.io/OpenPBR-viewer).

## Running locally

Install [npm](https://www.npmjs.com/), then:

    npm install

**Development** (with hot-reload):

    npx vite

Then open http://localhost:5173/OpenPBR-viewer in your browser.

**Production build**:

    npm run build
    npm run preview

Then open http://localhost:8080/OpenPBR-viewer in your browser.

This project uses the [Standard Shader Ball](https://github.com/usd-wg/assets/tree/main/full_assets/StandardShaderBall) asset.

## UI controls:

 - left-click mouse to rotate, right-click mouse to pan camera
 - F key to reset camera to [Standard Shader Ball](https://github.com/usd-wg/assets/tree/main/full_assets/StandardShaderBall) default
 - AWSD keys to fly
 - H key to hide/show the UI
 - P key to save a screenshot of the current render
 - F11 key to enter/exit fullscreen mode
