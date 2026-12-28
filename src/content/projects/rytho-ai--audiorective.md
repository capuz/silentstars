---
repo: "rytho-ai/audiorective"
name: "audiorective"
description: "Wholestack audio primitives for the web. Pick what you need, build with your agent."
readmeQualityOk: true
url: "https://github.com/rytho-ai/audiorective"
homepage: "https://audiorective.rytho.ai/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [82]
topics: ["agent-skills", "audio-visual", "daw", "mcp", "music", "open-source", "react", "synthesizer", "threejs", "typescript"]
stars: 21
forks: 1
openIssues: 4
closedIssues: 12
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-05T12:10:26Z"
lastCommitAt: "2026-12-28T13:35:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 52
maintainers: ["ChenPaulYu"]
openGraphImageUrl: "https://opengraph.githubassets.com/8290db790b9ce8cca26c4caea18c4e260846538548498d7a86cc80b00ffa2840/rytho-ai/audiorective"
---

# Audiorective

The wholestack audio primitives for the web.

Most Web Audio projects solve the same problems around the sound: state the UI can follow, scheduling, routing, latency and rendering. Audiorective solves each one once, in its own small package. It aims to do for the web what JUCE does for native audio.

**Pick what you need.** This is the core idea. Most packages solve one problem and work on their own with `core`. A drum machine can take `clock`, `sequencer` and `pads` and leave the rest; nothing else is installed or loaded. Plain Web Audio nodes mix in freely, so you can adopt one package without rewriting the rest of your audio code.

The audio engine owns its state. React, three.js, PlayCanvas or a plain canvas read and change that state directly. There is no second copy to keep in sync.

It also ships [agent skills](#agent-skills). With them, a coding agent builds on these packages instead of starting from scratch.

## Start with your coding agent

Paste this into Claude Code, Codex, Cursor or another coding agent, and replace the last line with what you want to build:
