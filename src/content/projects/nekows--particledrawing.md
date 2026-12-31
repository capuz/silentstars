---
repo: "NekoWs/ParticleDrawing"
name: "ParticleDrawing"
description: "A Minecraft mod for drawing shapes and text, animating particles, and creating entity effects with commands, data packs, or the Kotlin and Java APIs."
readmeQualityOk: true
url: "https://github.com/NekoWs/ParticleDrawing"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [93]
topics: ["api", "library", "minecraft", "neoforge-mod", "particles", "fabric", "fabric-mod"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-10T16:16:18Z"
lastCommitAt: "2026-12-31T11:23:48Z"
lastReleaseAt: "2026-12-31T09:29:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 62
maintainers: ["NekoWs", "Emikosama"]
openGraphImageUrl: "https://opengraph.githubassets.com/83548b7e443438a166d1b60a8dad3ff20fd4f58c97953f91346d637cb5c845f1/NekoWs/ParticleDrawing"
---

# ParticleDrawing

[Homepage](https://nekows.github.io/ParticleDrawing/) | [English](https://github.com/NekoWs/ParticleDrawing/blob/master/README.md) | [简体中文](https://github.com/NekoWs/ParticleDrawing/blob/master/README.zh-CN.md)

ParticleDrawing is a particle effects library for Minecraft on NeoForge, Forge and Fabric. Use `/pdraw` in chat, command
blocks, or data pack functions to draw shapes, animate particle groups, and run emitters. Mod
developers can build effects with the Kotlin and Java API. The mod also plays `.pdrawc` animations
exported from the ParticleDrawing editor.

The server sends group animations, lifetime curves, and client-side emitter configurations once.
Clients evaluate and render those effects locally. Bulk spawn, velocity, force, and
tracking updates are split into packets automatically.

Built-in soft dots and lines work without a custom resource pack, as do vanilla particle textures.
ParticleDrawing also supports custom PNG textures, per-particle UVs, independent width and height, fixed
orientation, additive blending, and dynamic lighting.
