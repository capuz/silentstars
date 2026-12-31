---
repo: "bharinosha/sculta"
name: "sculta"
description: "sculta is a 1.2 MB pure-Rust 3D modeling engine built for AI agents: scene API, headless rendering path, no heavy dependency chain, MIT licensed."
originalDescription: "sculta is a 1.2 MB pure-Rust 3D modeling engine built for AI agents: scene API, headless rendering path, no heavy dependency chain, MIT licensed."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/bharinosha/sculta"
homepage: "https://bharinosha.github.io/sculta/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["3d-modeling", "ai-agents", "engine", "rust", "sculta"]
stars: 332
forks: 43
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 3
createdAt: "2026-12-17T03:59:09Z"
lastCommitAt: "2026-12-31T11:23:40Z"
lastReleaseAt: "2026-12-22T16:44:01Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 16
maintainers: ["bharinosha"]
openGraphImageUrl: "https://opengraph.githubassets.com/15ca288677d40b4417c52085fb0edd54341fd86d14035179e0ddf22c86951a04/bharinosha/sculta"
---

# sculta · 3D Modeling Engine for AI Agents

**3D modeling for AI agents.** — Describe a part in a few lines of text and get a **validated 3D model + preview image + CAD file**. No Blender, no GPU; pure Rust, 1.2 MB.

---

## What it is

Sculta is a **3D modeling engine for AI agents**: a declarative modeling language + inspector + export (GLB / STEP / CAD) + preview rendering + MCP server.
The agent writes a few lines of `box / cyl / cut`, and it gives you an inspected solid model.

- **Declarative modeling**: `box` / `cyl` / `cut` / `union` … described in a few lines
- **Built-in validation**: geometric validity checks
- **Export**: GLB, STEP, CAD files
- **Preview rendering**: outputs PNG directly
- **MCP server**: called directly by Claude / Cursor, etc.
- **Pure Rust · 1.2 MB · no Blender / GPU needed**

## Quick start

```bash
npx -y sculta-3d eval --out flange.glb --render flange.png <<'EOF'
flange = box(4, 2, 0.4)
mat("steel", color=(0.55, 0.68, 0.85), metallic=0.9)
cut(cyl(0.5, 1))
EOF

# or build from source
cargo build --release
sculta spec                 # language cheat sheet
sculta eval --out part.glb part.sculta
sculta render --out part.png part.sculta
```
