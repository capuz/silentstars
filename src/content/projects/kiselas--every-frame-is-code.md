---
repo: "kiselas/every-frame-is-code"
name: "every-frame-is-code"
description: "Every frame is code: an Agent Skill for Claude Code, Codex and ChatGPT that makes motion graphics, 3D scenes and games in HTML/JS and renders them to MP4 frame by frame. Canvas 2D, WebGL, Three.js, GLSL, Web Audio."
readmeQualityOk: true
url: "https://github.com/kiselas/every-frame-is-code"
homepage: "https://kiselas.github.io/every-frame-is-code/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["ai-agents", "animation", "canvas", "claude-code", "claude-skill", "creative-coding", "generative-art", "glsl", "kinetic-typography", "motion-graphics"]
stars: 128
forks: 18
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-09-25T07:58:12Z"
lastCommitAt: "2026-12-13T19:22:18Z"
lastReleaseAt: "2026-12-13T19:22:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 69
undervaluedScore: 19
maintainers: ["kiselas"]
openGraphImageUrl: "https://opengraph.githubassets.com/04465ce6dd34249aed29735d17c00ae2800b1a558fee1be12c2894b135bc7f9f/kiselas/every-frame-is-code"
---

# motion-kit

**Every frame is code.** A knowledge kit that lets an AI agent make graphics with code:<br>
videos, explainers, kinetic typography, 3D scenes, pixel-art films and games, and then render them to MP4 on its own.

[Changelog](https://github.com/kiselas/every-frame-is-code/blob/HEAD/CHANGELOG.md) · [Roadmap](https://github.com/kiselas/every-frame-is-code/blob/HEAD/ROADMAP.md) · [Interactive gallery](https://kiselas.github.io/every-frame-is-code/examples/)

## Why

Models can write graphics code, but without rules they produce the same screensaver every time: a dark navy background, a neon gradient, particles "for atmosphere", everything moving linearly and all at once, text on top of objects, and crossfades as the only transition.

motion-kit is a set of rules and recipes that closes those gaps. The core architectural idea: **a frame is a pure function of time**, `draw(ctx, t)`. Everything else follows from it:
