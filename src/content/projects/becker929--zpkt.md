---
repo: "becker929/zpkt"
name: "zpkt"
description: "Agentic music production harness for Ableton Live 12"
readmeQualityOk: true
url: "https://github.com/becker929/zpkt"
language: "Python"
languages: ["Python"]
languagePcts: [70]
topics: ["ableton-live", "ai-agents", "audio-analysis", "claude-code", "music-production", "techno"]
stars: 8
forks: 0
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-30T22:08:30Z"
lastCommitAt: "2026-12-29T09:28:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 49
maintainers: ["becker929"]
openGraphImageUrl: "https://opengraph.githubassets.com/e49261cec8c159e2f6c6eea5ab449b0416b4452366657cfda65f21a39e7b52ed/becker929/zpkt"
---

# zpkt

Tools for making techno with an agent at the controls. I built zpkt to finish my own tracks:
an agent changes the song, renders it, measures the render and shows me the result, and I
decide by ear.

There are two ways to work, side by side. Pick the one that fits, or use both:

| | [`zpkt daw`](https://github.com/becker929/zpkt/blob/HEAD/src/zpkt/daw/) | [`zpkt ableton_live`](https://github.com/becker929/zpkt/blob/HEAD/src/zpkt/ableton_live/) |
|---|---|---|
| **What it is** | A DAW of its own, without a window. It reads a Live set, hosts your plug-ins and renders. | A driver for Ableton Live 12. It works in the set you have open. |
| **Pick it to** | Try many versions fast: it renders in parallel, and after an edit only what changed. | Use everything Live has, and see and touch the song in Live's window. |
| **Live** | Not needed. It never opens Live by itself. | Has to be running. |
