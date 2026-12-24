---
repo: "MasatoMakino/threejs-shader-materials"
name: "threejs-shader-materials"
description: "Collection of shader materials for three.js"
readmeQualityOk: true
url: "https://github.com/MasatoMakino/threejs-shader-materials"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [64, 31]
stars: 361
forks: 26
openIssues: 1
closedIssues: 25
watchers: 7
contributors: 2
recentReleases: 1
createdAt: "2019-06-30T02:59:26Z"
lastCommitAt: "2026-12-24T12:35:35Z"
lastReleaseAt: "2026-12-23T02:09:35Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 99
undervaluedScore: 36
maintainers: ["MasatoMakino", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4555c379875150e760d2e8e7e7c2090135ba5565d1e0bc3f80c9be61b6c6967d/MasatoMakino/threejs-shader-materials"
---

# threejs-shader-materials

> Collection of shader materials for three.js

## Demo

[Demo page](https://masatomakino.github.io/threejs-shader-materials/demo/)

## Getting Started

### Install

```bash
npm install @masatomakino/threejs-shader-materials --save-dev
```

### Import

threejs-shader-materials is composed of ES6 modules and TypeScript d.ts files.

At first, import classes,

```js
import { HexGridMaterial } from "@masatomakino/threejs-shader-materials";
```

and set material.

```js
const geo = new SphereGeometry(10, 64, 64);
const mat = new HexGridMaterial();
const mesh = new Mesh(geo, mat);
scene.add(mesh);
```

### Renderer

The materials are node materials that are written in TSL (Three.js Shading Language). `WebGPURenderer` renders them without additional setup.

To render them with `WebGLRenderer`, set a `WebGLNodesHandler` on the renderer. It builds GLSL from the TSL nodes.

```js
import { WebGLRenderer } from "three";
import { WebGLNodesHandler } from "three/examples/jsm/tsl/WebGLNodesHandler.js";

const renderer = new WebGLRenderer();
renderer.setNodesHandler(new WebGLNodesHandler());
```
