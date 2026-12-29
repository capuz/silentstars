---
repo: "tavlei/tavlei-fx"
name: "tavlei-fx"
description: "3D game effects for coding agents. Search by phrase, preview an effect and get the call for Unity 6 URP or three.js. Includes a skill, CLI and local MCP server. MIT, public preview."
readmeQualityOk: true
url: "https://github.com/tavlei/tavlei-fx"
homepage: "https://tavlei.github.io/tavlei-fx/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["game-development", "glsl", "mcp", "particle-system", "particles", "shaders", "threejs", "typescript", "unity", "unity3d"]
stars: 1
forks: 0
openIssues: 197
closedIssues: 24
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-04T15:49:03Z"
lastCommitAt: "2026-12-29T05:25:02Z"
lastReleaseAt: "2026-12-29T04:46:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 77
undervaluedScore: 60
maintainers: ["sashaboriskin", "denmalbas007"]
openGraphImageUrl: "https://opengraph.githubassets.com/4c093bbfa9f2af0a2c14d7c03cfafbfed1d1c858e88e8999e7114c7ff01b1156/tavlei/tavlei-fx"
promoted: true
postedAt: "2026-12-27T07:58:15.883Z"
---

# Tavlei FX

**3D game effects for coding agents.** Describe an effect, preview it and get the call for an existing Unity 6 URP or three.js game. Both engines read the same effect definition. MIT licensed.

[Search effects](https://tavlei.github.io/tavlei-fx/) · [Install the skill](#ask-a-coding-agent) · [Unity](#unity) · [three.js](#threejs) · [JSON](#get-a-call-over-http) · [CLI and MCP](#cli-and-mcp)

> When the wizard lands, send an ice ring out from her feet. Keep the landing and damage logic as it is. Check a second jump.

[**Ice nova on landing**](https://tavlei.github.io/tavlei-fx/?fx=nova%2Fring%3Aice&style=toon&event=landing) resolves to `nova/ring` with element `ice`. Run one call from the landing event.

```js
// landingPoint is the world-space ground contact [x, y, z].
fx.play('nova/ring:ice', { at: landingPoint, style: 'toon' })
```

```csharp
// landingPoint is the world-space ground contact (Vector3).
Fx.Play("nova/ring", landingPoint, element: "ice", style: "toon");
```
