---
repo: "tavlei/tavlei-fx"
name: "tavlei-fx"
description: "3D game effects for coding agents. Search by phrase, preview an effect and get the call for Unity 6 URP or three.js. Includes a skill, CLI and local MCP server. MIT, public preview."
readmeQualityOk: true
url: "https://github.com/tavlei/tavlei-fx"
homepage: "https://tavlei.github.io/tavlei-fx/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["game-development", "glsl", "mcp", "particle-system", "particles", "shaders", "threejs", "typescript", "unity", "unity3d"]
stars: 1
forks: 0
openIssues: 197
closedIssues: 24
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-04T15:49:03Z"
lastCommitAt: "2026-12-28T15:58:18Z"
lastReleaseAt: "2026-12-28T13:41:01Z"
status: "newborn"
tags: ["hidden_gem", "under_pressure"]
healthScore: 78
undervaluedScore: 56
maintainers: ["denmalbas007", "sashaboriskin"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c093bbfa9f2af0a2c14d7c03cfafbfed1d1c858e88e8999e7114c7ff01b1156/tavlei/tavlei-fx"
promoted: true
postedAt: "2026-12-27T07:58:15.883Z"
---

# Tavlei FX

**3D game effects for coding agents.** Describe an effect, preview it and get the call for an existing Unity 6 URP or three.js game. Both engines read the same effect definition. MIT licensed.

[Search effects](https://tavlei.github.io/tavlei-fx/) · [Install the skill](#ask-a-coding-agent) · [Unity](#unity) · [three.js](#threejs) · [JSON](#get-a-call-over-http) · [CLI and MCP](#cli-and-mcp)

> When the wizard lands, send an ice ring out from her feet. Keep the landing and damage logic as it is. Check a second jump.

[**Ice nova**](https://tavlei.github.io/tavlei-fx/?fx=nova%2Fring%3Aice&style=toon) resolves to `nova/ring` with element `ice`. Run one call from the landing event.

```js
const { x, y, z } = player.getWorldPosition(new THREE.Vector3())
fx.play('nova/ring:ice', { at: [x, y, z], style: 'toon' })
```

```csharp
Fx.Play("nova/ring", transform.position, element: "ice", style: "toon");
```

[Browse 461 effects](https://tavlei.github.io/tavlei-fx/catalog/) across 639 effect and style combinations. The browser previews use three.js WebGL. Unity 6 URP support is in preview and visual parity is under review.
