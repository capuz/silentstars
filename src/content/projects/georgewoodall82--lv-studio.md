---
repo: "georgewoodall82/lv-studio"
name: "lv-studio"
description: "Visual UI designer for LVGL 9 in Rust: real-LVGL preview, C export for LVGL 9.0-9.6, MCP server for AI agents"
readmeQualityOk: true
url: "https://github.com/georgewoodall82/lv-studio"
homepage: "https://georgewoodall82.github.io/lv-studio/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["egui", "embedded", "gui", "lvgl", "mcp", "rust", "ui-designer"]
stars: 74
forks: 3
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 10
createdAt: "2026-12-06T18:18:58Z"
lastCommitAt: "2026-12-17T22:54:43Z"
lastReleaseAt: "2026-12-17T23:01:29Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 37
maintainers: ["georgewoodall82", "Skrucz"]
openGraphImageUrl: "https://opengraph.githubassets.com/047ed84eb4e98ea678d62b66c9fbc96b9f14cadb3521a8e7ea8f0476eaf60125/georgewoodall82/lv-studio"
---

# LV Studio

Drag, style and wire up embedded UIs on a canvas that is rendered by the <i>real</i> LVGL library,<br>
then export clean C code. Comes with an MCP server so AI agents can design alongside you.</p>

## Why

SquareLine Studio and EEZ Studio are the tools people reach for to design LVGL UIs. LV Studio is an open, scriptable
alternative built around one idea: **the preview must never lie**.

* The canvas is drawn by **LVGL 9.6 itself** (compiled in, run in a sandboxed worker process) — same fonts, same
  anti-aliasing, same flex/grid layout, same theme, same pixels as on your device.
* The **code generator and the preview execute the same instruction list**. What you see is literally the sequence of
  `lv_*` calls that gets written to your `.c` files.
* Everything the GUI can do, an **AI agent can do over MCP** — on the very document you have open.
