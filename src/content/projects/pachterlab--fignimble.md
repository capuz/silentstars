---
repo: "pachterlab/Fignimble"
name: "Fignimble"
description: "Multi-panel figures for publication, assembled from Python: edit on a canvas, in code, or with a coding agent"
readmeQualityOk: true
url: "https://github.com/pachterlab/Fignimble"
homepage: "https://pachterlab.github.io/Fignimble/"
language: "Swift"
languages: ["Swift", "Python"]
languagePcts: [51, 48]
stars: 104
forks: 9
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 4
recentReleases: 10
createdAt: "2026-11-16T22:54:20Z"
lastCommitAt: "2026-12-15T23:40:10Z"
lastReleaseAt: "2026-11-24T19:59:11Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 40
maintainers: ["lakigigar", "josephrich98"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce96ed9124faab780ba09add26bea18cd1e545e12e05f46c4fa3b5c66fbc6ea7/pachterlab/Fignimble"
---

# Fignimble

Fignimble assembles multi-panel figures for publication, and conference posters, the part of Illustrator scientists actually use, with Python
underneath everything. Each figure is a short Python file that places panels, pictures, text and arrows; each panel
is drawn by matplotlib code. You edit a figure on the canvas (drag, resize, align, retype), in the code pane, or by
asking a coding agent (Claude Code, Codex, Gemini CLI) in Fignimble's terminal. All three change the same files, and
Fignimble re-renders as they change. A poster is a figure too: it places the paper's figures whole, drawn from
their code, so it changes when they do.

**User guide: [pachterlab.github.io/Fignimble](https://pachterlab.github.io/Fignimble/)**

Fignimble is built on [Manimble](https://github.com/pachterlab/Manimble): the engine/app split, the JSON-lines
protocol, the undo model that coexists with an agent's edits, the terminal drawer and the agent instruction files
come from there.
