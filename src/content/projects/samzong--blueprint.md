---
repo: "samzong/blueprint"
name: "blueprint"
description: "From a brief to a shippable page — pitch, deck, archive, prototype."
readmeQualityOk: true
url: "https://github.com/samzong/blueprint"
homepage: "https://trybp.page"
language: "Go"
languages: ["Go"]
languagePcts: [94]
topics: ["agents", "ai", "demo", "design", "documentation", "llm", "mvp", "no-code", "pitch", "presentation"]
stars: 6
forks: 0
openIssues: 5
closedIssues: 9
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-07-28T03:41:24Z"
lastCommitAt: "2026-12-08T18:01:48Z"
lastReleaseAt: "2026-12-03T08:16:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 53
maintainers: ["samzong"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0d6b41d35b57f3799917dd633692303552c435f3f8a7b8ba9d4f6c2915ffb9e/samzong/blueprint"
---

# blueprint

Blueprint turns a conversational brief into a portable static Artifact: one managed output project or standalone file.
The single static Go binary (`blueprint` / `bp`, `CGO_ENABLED=0`) owns scaffolding, compilation, validation, SSE live preview, SVG/PNG export, and Cloudflare deployment.
The embedded Agent Skill guides coding agents through Kind selection, open visual authoring, chart verification, and rendered acceptance.

## Architecture highlights

- Single static binary: Go 1.27 binary with embedded templates, `Reveal.js`, `archive-runtime.js`, `resvg.wasm`, and the Agent Skill (`embed.FS`).
- Closed three-Kind model: `page` (standalone HTML), `slides` (16:9 Reveal.js stage deck), and `docs` (searchable GFM + Mermaid documentation site), plus file-level `.svg` diagram validation, preview, and PNG/SVG export.
- Sacred `index.html` ownership: `blueprint preview` and `blueprint deploy` serve and publish on-disk HTML as-is without recompiling over it; `blueprint build` refuses to overwrite any non-stamped or hand-edited `index.html` or modified `llms*.txt` sidecar.
