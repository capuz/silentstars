---
repo: "maxliebscher/FeldenEngine"
name: "FeldenEngine"
description: "A free modular three.js engine for large worlds: streaming, culling, shadows, baked and live light, film rendering. WebGPU and WebGL 2."
readmeQualityOk: true
url: "https://github.com/maxliebscher/FeldenEngine"
homepage: "https://feldenengine.com"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [96]
topics: ["3d", "culling", "game-engine", "gamedev", "global-illumination", "javascript", "lod", "open-world", "rendering", "threejs"]
stars: 17
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2027-01-01T22:50:25Z"
lastCommitAt: "2027-01-02T10:38:45Z"
lastReleaseAt: "2027-01-01T22:53:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 87
undervaluedScore: 20
maintainers: ["maxliebscher"]
openGraphImageUrl: "https://opengraph.githubassets.com/a32178ac86c96730fc91e593573bee1183de699a5b409923e6f4f0c5cc715f65/maxliebscher/FeldenEngine"
fundingLinks: ["GITHUB:https://github.com/maxliebscher", "CUSTOM:https://paypal.me/maxliebscher"]
discussionCount: 0
---

[Fly through the valley](https://maxliebscher.github.io/FeldenEngine/examples/valley.html) · [All examples](https://maxliebscher.github.io/FeldenEngine/examples/) · [River tour film](https://github.com/maxliebscher/FeldenEngine/blob/main/docs/media/valley.mp4) · [feldenengine.com](https://feldenengine.com) · [Install](#install-in-a-new-app) · [Skills](#skills) · [API](https://github.com/maxliebscher/FeldenEngine/blob/HEAD/docs/API.md)

*To run the gallery locally, use `git clone https://github.com/maxliebscher/FeldenEngine.git`, then `cd FeldenEngine`, `npm ci` and `npm run examples`. Choose **First light**.*

FeldenEngine helps you draw large Three.js scenes by skipping hidden objects and loading nearby ones.
You can also reuse shadows, bake light and render a film at exact times.

## Install in a new app

Use Node.js 24 and npm for these examples. Start in the directory where you want to
create the app, outside the gallery checkout.

```sh
mkdir felden-demo
cd felden-demo
npm init -y
npm install feldenengine three@0.188.0
npm install -D vite@8.4.6
```
