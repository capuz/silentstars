---
repo: "Z1rconium/gpt-image-panel"
name: "gpt-image-panel"
description: "Self-hosted web panel for GPT-compatible image generation APIs — generate, edit, and manage your images in one place."
readmeQualityOk: true
url: "https://github.com/Z1rconium/gpt-image-panel"
homepage: "https://gpt-image-linux.onrender.com"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [51, 31]
stars: 140
forks: 30
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-01T07:40:32Z"
lastCommitAt: "2026-12-05T12:29:27Z"
lastReleaseAt: "2026-05-11T00:53:30Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 37
maintainers: ["Z1rconium"]
openGraphImageUrl: "https://opengraph.githubassets.com/64b27e704b53bd60c08434f96bef7454022e98d259993dfff4758201e84d61f0/Z1rconium/gpt-image-panel"
---

## Overview

GPT Image Panel is a web UI for image generation, editing, and gallery management, backed by your own server. It connects to an external GPT-compatible image API and keeps images plus metadata in local SQLite.

This project is only a control panel. It does not provide, proxy, resell, or modify any upstream model service. Generation capability, billing, account permissions, and content policy all come from the provider you configure.

## Features

- **Generation** via `/v1/images/generations`, `/v1/responses`, or OpenAI-compatible `/v1/chat/completions`. **GPT Image 2.6** (`flare`/`sunburst`) adds complexity control, vector SVG, animated GIF, and markup-guided edits; `gpt-image-2` remains the default.
- **Editing** via `/v1/images/edits` with a browser mask editor (brush/shape/lasso, feathering, gap-fill) and markup editor. Masked results paste back onto the untouched original with a color-drift guard.
