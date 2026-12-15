---
repo: "Voluma-ai/vlam"
name: "vlam"
description: "VLAM! - A WebGPU Gaussian Splat viewer for three.js"
readmeQualityOk: true
url: "https://github.com/Voluma-ai/vlam"
homepage: "https://vlam.voluma.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["gaussian-splatting", "lcc", "ply", "rad", "sog", "sogs", "splat", "spz", "three-js", "threejs"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 21
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-17T16:40:28Z"
lastCommitAt: "2026-12-15T10:03:49Z"
lastReleaseAt: "2026-09-02T20:14:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 57
maintainers: ["meditation-error", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1304194845/01531e78-6f9c-4251-ba8b-7805bb18b69a"
discussionCount: 0
---

# VLAM!

A WebGPU Gaussian Splat viewer for three.js, extensible with TSL shader modifiers.

**Docs and demo:** [https://vlam.voluma.ai](https://vlam.voluma.ai) · [get started](https://github.com/Voluma-ai/vlam/blob/HEAD/site/get-started.md) · [guides](https://github.com/Voluma-ai/vlam/blob/HEAD/docs/guide/README.md)

Local site and generated API: `npm run dev` [http://localhost:5170](http://localhost:5170)

## Install

```bash
npm install @voluma/vlam three
```

`three` is a peer dependency (`>= 0.186.0`).

## Usage

```ts
import * as THREE from 'three/webgpu';
import { SplatMesh } from '@voluma/vlam';
import { loadSplatData } from '@voluma/vlam/loaders';

const renderer = new THREE.WebGPURenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.01, 100);
camera.position.set(1, 0.5, 1.4);
camera.lookAt(0, 0, 0);

const splats = new SplatMesh(await loadSplatData('/scene.sog'));
scene.add(splats);

renderer.setAnimationLoop(() => {
 splats.update(camera, renderer);
 renderer.render(scene, camera);
});
```
