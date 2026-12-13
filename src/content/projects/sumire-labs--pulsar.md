---
repo: "Sumire-Labs/Pulsar"
name: "Pulsar"
description: "A new Starlight-based RGB/SCALAR lighting engine for Cleanroom."
readmeQualityOk: true
url: "https://github.com/Sumire-Labs/Pulsar"
language: "Java"
languages: ["Java"]
languagePcts: [100]
stars: 17
forks: 6
openIssues: 2
closedIssues: 24
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-04-09T16:26:29Z"
lastCommitAt: "2026-12-13T12:45:37Z"
lastReleaseAt: "2026-07-23T11:59:24Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 55
maintainers: ["pepelys"]
openGraphImageUrl: "https://opengraph.githubassets.com/117fac954987772f96555d55995b7496311f9b8983dc0a30b9ad75e4ae8c7f44/Sumire-Labs/Pulsar"
---

# Pulsar Lighting Engine

## Overview

Pulsar is a lighting engine mod for Cleanroom, based on Starlight and SuperNova.
It replaces Minecraft's vanilla lighting engine with queue-based breadth-first search (BFS) light propagation derived from Starlight.
It offers a non-colored SCALAR lighting mode like Starlight and a full RGB colored lighting mode like SuperNova.

## Features

- RGB colored lighting: Calculates block light and sky light per RGB channel, accounting for light source colors and filtering through blocks such as stained glass.
- SCALAR mode: Uses conventional, non-colored lighting calculations, like Starlight.
- Dynamic lighting (gameplay lighting enabled by default) for light-emitting blocks and lava buckets held in either hand or dropped on the ground, with visual-only or gameplay lighting.
- Burning mobs and players also emit dynamic light using the fire source color, combined with any held light.
- Dynamic light uses a round 7.75-block falloff in open air, preserving source hues while respecting closed faces, opacity and colored-glass absorption. Detours around obstacles add attenuation.
