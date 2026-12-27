---
repo: "archyne/archyne"
name: "archyne"
description: "A visual editor for Mermaid diagrams — draw on a canvas, get Mermaid code. Local-first: no server, no accounts."
readmeQualityOk: true
url: "https://github.com/archyne/archyne"
homepage: "https://archyne.github.io/archyne/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["c4-model", "diagram-editor", "diagrams", "flowchart", "local-first", "mcp", "mermaid", "react", "typescript", "uml"]
stars: 69
forks: 9
openIssues: 1
closedIssues: 4
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-08-01T15:45:12Z"
lastCommitAt: "2026-12-27T15:28:40Z"
lastReleaseAt: "2026-08-22T17:56:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 36
maintainers: ["dariodd", "dependabot[bot]", "mriccobene"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4c46fa75eddc5d9a4cce63ff35ce714b7bdc27e293c9f7e8a606c3242c54796/archyne/archyne"
---

# Archyne — a visual editor for Mermaid diagrams

A draw.io-style diagram editor with **two-way sync to Mermaid code**. Edit visually
(drag-and-drop, connect, rename) or edit the Mermaid text — each side updates the
other. Because the document _is_ standard Mermaid, LLMs can generate, read, and
modify your diagrams as plain text, and anything they produce opens on the canvas.

Runs entirely on your own machine — in a browser, as a desktop app, inside
VS Code or inside Obsidian. No server, no accounts, nothing leaves it. Self-host by serving the
`dist/` folder from any static file server.

## Try it

**[Open the live demo →](https://archyne.github.io/archyne/)** — it is the same
static build, running in your browser. Nothing is uploaded.

Or run it locally, with no clone and no build:

```sh
npx archyne                 # opens http://localhost:4173
npx archyne diagram.mmd     # …with a diagram already loaded
```

Or inside the editor you already have open:

```sh
code --install-extension naxeris.archyne
```
