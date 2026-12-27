---
repo: "deveshpunjabi/webgl-pro-max"
name: "webgl-pro-max"
description: "A professional AI development skill that trains coding agents and LLMs to design, build, test, and deploy modern premium websites with advanced animations and 3D interactive experiences"
readmeQualityOk: true
url: "https://github.com/deveshpunjabi/webgl-pro-max"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["3d-website", "3d-website-builder", "agent", "agent-skills", "3d-skill", "agent-skill"]
stars: 18
forks: 11
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-05T04:27:43Z"
lastCommitAt: "2026-12-27T15:41:16Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 29
maintainers: ["deveshpunjabi"]
openGraphImageUrl: "https://opengraph.githubassets.com/f45557fd96928556b85434af943d2bf15c4a5a09133de58ecbb401b7e369de54/deveshpunjabi/webgl-pro-max"
---

Three.js r188, locked R3F v9/v10 WebGPU/TSL paths, GSAP camera splines, Rapier 3D physics, and a live Chromium WebGL gate.

---

## Why

Coding agents routinely break 3D builds in the same four ways: importing removed Three.js passes, mixing WebGL2 and WebGPU post-processing, hallucinating dead `.glb` / `.hdr` URLs, and calling React `setState` inside `useFrame`.

| Without `webgl-pro-max` | With `webgl-pro-max` |
|---|---|
| Removed r188 symbols (`SSAOPass`, `Water2`, `LightProbe`) break builds | Locked **R3F v9 (WebGL2)** or **R3F v10 (WebGPU/TSL)** r188+ paths |
| `setState` inside `useFrame` tanks FPS & stalls Rapier collisions | Zero-rerender `useFrame` refs + `<InstancedRigidBodies>` under `60` draws |
| Hallucinated `.glb` URLs & blank `<canvas>` marked "done" | Procedural GLSL/TSL shaders + Chromium SwiftShader pixel-variance & scroll gate |

---

## Install

Works with **Claude Code**, **Cursor**, **Codex**, **Gemini CLI**, **Antigravity**, and any AAIF-compatible coding agent.

```bash
npx skills add deveshpunjabi/webgl-pro-max --skill webgl-pro-max -g -y
```
