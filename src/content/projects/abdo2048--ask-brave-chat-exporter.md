---
repo: "abdo2048/Ask-Brave-Chat-Exporter"
name: "Ask-Brave-Chat-Exporter"
description: "A browser userscript that exports Ask Brave AI conversations to Markdown and styled HTML"
readmeQualityOk: true
url: "https://github.com/abdo2048/Ask-Brave-Chat-Exporter"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 37
forks: 5
openIssues: 1
closedIssues: 11
watchers: 5
contributors: 2
recentReleases: 4
createdAt: "2025-12-30T12:28:41Z"
lastCommitAt: "2027-01-01T11:43:27Z"
lastReleaseAt: "2026-12-12T21:29:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 58
maintainers: ["abdo2048", "webbrain-one"]
openGraphImageUrl: "https://opengraph.githubassets.com/f88479b85ad058c4be5458ccc21ebc2fe036122b8896aa06be9e2ff0e7c22bd0/abdo2048/Ask-Brave-Chat-Exporter"
---

## Screenshots

  &nbsp;

&nbsp;

  &nbsp;

&nbsp;

  &nbsp;

&nbsp;

## Features

### Core

- **Multi-format export** — select Markdown (`.md`), HTML (`.html`), PDF, or combine them in one export action.
- **Sequential downloads** — optional and off on first use; the choice is remembered separately on standard Brave Search and Safe Search. Automatic sequencing requires the manager's Browser API mode: select **Browser API** in Tampermonkey, or enable **Settings | Backup → Use browser download API** and the downloads permission in Violentmonkey on Chromium. Violentmonkey on Firefox uses a tab-based path and always retains the manual **Continue to next file** step. Other unsupported modes use the same safe fallback. For PDF co-exports, supported modes wait for companion downloads before printing: OFF starts multiple files in parallel; ON starts them one at a time.
- **Two PDF profiles** — Reading keeps screen-scale type, light reader surfaces, available cited Sources, and captured shopping results. Print-friendly uses smaller print-scale type and hides Sources and shopping cards. Both open a sandboxed browser print preview for Save as PDF.
