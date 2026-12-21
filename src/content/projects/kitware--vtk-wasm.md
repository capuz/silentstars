---
repo: "Kitware/vtk-wasm"
name: "vtk-wasm"
description: "Use VTK for 3D scientific visualization in browsers through WebAssembly"
readmeQualityOk: true
url: "https://github.com/Kitware/vtk-wasm"
homepage: "https://kitware.github.io/vtk-wasm/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [72, 28]
topics: ["3d-graphics", "js", "scientific-visualization", "vtk", "wasm", "web"]
stars: 31
forks: 12
openIssues: 3
closedIssues: 11
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2025-05-02T15:43:37Z"
lastCommitAt: "2026-12-21T14:43:05Z"
lastReleaseAt: "2025-12-23T15:28:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 62
maintainers: ["jspanchu", "github-actions[bot]", "jourdain"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f0e4fae7c32d00a109ee187a9ada00f729bf5eca9d7bdbefd25a3ba943b9c73/Kitware/vtk-wasm"
---

# @kitware/vtk-wasm

JavaScript bindings for loading and driving [VTK](https://www.vtk.org) compiled to WebAssembly — build 3D visualizations in the browser with no C++ required.

**Full documentation, guides, and API reference:** https://kitware.github.io/vtk-wasm/

## Usage

Install the package:

```bash
npm install @kitware/vtk-wasm
```

Load the runtime, create a session, and use its `vtk` namespace:

```js
import { loadAsync } from "@kitware/vtk-wasm";
const BUNDLE = "https://raw.githack.com/Kitware/vtk-wasm/dist/latest/vtk-wasm32-emscripten.tar.gz";
const runtime = await loadAsync({url: BUNDLE });
const session = runtime.createStandaloneSession();
const vtk = session.vtk;

const cone = vtk.vtkConeSource();
// ... build and render your scene
```

No build step? Load the UMD bundle from a CDN and use the global `vtkwasm`:

```html
<script src="https://unpkg.com/@kitware/vtk-wasm/vtk-umd.js"></script>
```

See the [Loading VTK.wasm guide](https://kitware.github.io/vtk-wasm/guide/js/loading) to get started and the [API reference](https://kitware.github.io/vtk-wasm/api/) for every export.

## Contributing

Requires [Node.js](https://nodejs.org/) (LTS).
