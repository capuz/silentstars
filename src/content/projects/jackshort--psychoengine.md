---
repo: "JackShort/PsychoEngine"
name: "PsychoEngine"
description: "Agent-first simulation & game engine. For your craziest ideas."
readmeQualityOk: true
url: "https://github.com/JackShort/PsychoEngine"
homepage: "https://psychoengine.ai/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [54, 25]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T08:11:30Z"
lastCommitAt: "2026-12-18T21:48:41Z"
lastReleaseAt: "2026-12-18T21:40:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 48
maintainers: ["JackShort"]
openGraphImageUrl: "https://opengraph.githubassets.com/6e8ac54dac137560e264f060b299e2aea8206956876769cddd0a894b36e2e3e8/JackShort/PsychoEngine"
---

# Psycho Engine

An agent-first engine for **games, real-time simulation, and film**. Agents write [Psychoscript](https://github.com/anomalyco/psychoscript). Psycho Engine builds, simulates, and renders the rest.

[Try the interactive bunker demo at psychoengine.ai](https://psychoengine.ai/) or [explore the source and run it locally](https://github.com/JackShort/PsychoEngine/blob/HEAD/landing/bunker/).

### Engine Trailer — rendered in-engine

No visual editor, no cloud service, no arbitrary host code: agents get a confined language, transactional revisions, warm WebGPU previews, and one deterministic 60 Hz 3D world with three outputs:

- **Play it** — real-time WebGPU games exported as standalone static browser builds (interpolated up to 120 FPS; no backend or LLM required).
- **Simulate it** — faster-than-real-time headless physics, counterfactual forks (`run.fork`, `run.intervene`), and telemetry sweeps (`run.measure`).
- **Film it** — 24 FPS multi-shot virtual production with lens/DoF/shutter control, shot lighting, actor direction, and linear OpenEXR + stereo WAV masters.

Runs on Linux x86_64, macOS (Apple silicon and Intel), and Windows x64.
