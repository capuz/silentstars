---
repo: "loqiv/retikz"
name: "retikz"
description: "AI-Friendly Semantic Graphics Framework"
readmeQualityOk: true
url: "https://github.com/loqiv/retikz"
homepage: "https://loqiv.github.io/retikz/"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [70, 30]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-11-27T11:01:12Z"
lastCommitAt: "2026-12-20T09:34:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 65
maintainers: ["Pionpill"]
openGraphImageUrl: "https://opengraph.githubassets.com/1df53c1d2d0e305ef688e41affe3fdec2966931dbc477616c52562662ba08814/loqiv/retikz"
---

# retikz

[English](https://github.com/loqiv/retikz/blob/HEAD/README.md) | [简体中文](https://github.com/loqiv/retikz/blob/HEAD/README.zh.md)

> retikz is an AI-native, IR-first diagram primitive library. It ships official React and vanilla-JavaScript APIs, inspired by TikZ.

retikz is built around a durable JSON IR, not around any single UI framework. React (`@retikz/react`) and vanilla JavaScript (`@retikz/vanilla`) are the two officially maintained APIs today, while Vue, Svelte, or other runtimes can integrate by producing the same IR or by building thin adapters on top of `@retikz/core`.

It is not another chart template library. Think of it as a drawing foundation for relationship diagrams, technical explanations, geometric sketches, annotated figures, and AI-generated or AI-edited diagrams.

## Why retikz?

retikz's architecture starts with one durable drawing contract: Sugar JSX, Kernel JSX, future text DSLs, plain JavaScript objects, Vue or other framework adapters, and AI output can all converge into the same JSON IR before rendering.
