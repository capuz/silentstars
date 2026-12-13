---
repo: "Pardesco/algorithmic-art-skill"
name: "algorithmic-art-skill"
description: "A Claude Agent Skill for algorithmic/generative art: deterministic seeded pieces, render-critique loop, print/SVG/laser/video export, audio-reactive + Blender escalation"
readmeQualityOk: true
url: "https://github.com/Pardesco/algorithmic-art-skill"
language: "HTML"
languages: ["HTML", "JavaScript"]
languagePcts: [78, 22]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-07-27T18:16:02Z"
lastCommitAt: "2026-12-13T18:17:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 68
undervaluedScore: 12
maintainers: ["Pardesco"]
openGraphImageUrl: "https://opengraph.githubassets.com/714cd031bd2f5c160039a26c962c398ce7576322b57dea0c32166363b7355713/Pardesco/algorithmic-art-skill"
---

# algorithmic-art — an agent skill for generative art

An [Agent Skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills) for making algorithmic art that looks intentional, runs deterministically, and exports to real media: screen, print, pen plotter, laser cutter, and video. Written for any capable coding agent. It's tested with Claude Code and OpenAI Codex.

Built as an alternative to Anthropic's official `algorithmic-art` skill, with different priorities:

| | Official skill | This skill |
|---|---|---|
| Process | Write a 4–6 paragraph "philosophy" manifesto first | 3-sentence intent, then design the system |
| Feedback | None — ship blind | **Mandatory render → contact sheet → graded critique → revise loop** |
| Variety | Whatever the model defaults to | Anti-default rule, technique catalog, composition playbook |
| Stack | p5.js from CDN (breaks under strict CSP) | Zero-dependency vanilla canvas engine, works offline |
| Branding | Anthropic fonts/colors mandated | Neutral dark chrome, yours to restyle |
| Media | Screen PNG only | Print-res PNG, **SVG in mm for plotter/laser/CNC**, video via ffmpeg, audio-reactive, Blender escalation |
