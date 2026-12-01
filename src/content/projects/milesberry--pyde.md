---
repo: "milesberry/pyde"
name: "pyde"
description: "Self-contained Python-in-the-browser IDE (Pyodide + CodeMirror)"
readmeQualityOk: true
url: "https://github.com/milesberry/pyde"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
stars: 5
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-07T18:44:00Z"
lastCommitAt: "2026-12-01T21:45:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 57
undervaluedScore: 25
maintainers: ["milesberry"]
openGraphImageUrl: "https://opengraph.githubassets.com/36d7a851b8b08df5b94c1df4a4609e499ab2ae71ad56e688178fbc48849b99aa/milesberry/pyde"
---

# pyde

A self-contained, single-file Python IDE that runs entirely in the browser — no server, no install, no build step. Double-click `index.html`, or use it live at **[milesberry.net/pyde](https://milesberry.net/pyde/)**.

Built for teaching (GCSE/A Level CS style exercises), but useful for any quick "write and run some Python" need.

## Features

- **Run Python** — full CPython 3.12, compiled to WebAssembly (via [Pyodide](https://pyodide.org)), executing directly in your tab. stdout/stderr are captured and shown in the console, with errors colour-coded.
- **New** — a clearly-labelled way to start a blank program, distinct from just deleting everything in the editor (which reads as normal practice to a pupil watching, when the point is to save the old one and start a deliberate new one).
- **Syntax highlighting** — [CodeMirror 5](https://codemirror.net/5/) with a Python mode and a dark (Dracula) / light (Eclipse) theme toggle. Copying a selection also writes a colour-highlighted `text/html` version to the clipboard alongside the plain text, matching the current theme, so pasting into Word/OneNote/Google Docs keeps the syntax colours instead of landing as flat text.
