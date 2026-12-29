---
repo: "MandalorianBatman/austere-axi"
name: "austere-axi"
description: "Coding agents write review pages in OpenUI Lang (a few hundred tokens, not a whole HTML page). You annotate them in the browser; notes go back by statement name and the agent patches only those. Local, MIT."
readmeQualityOk: true
url: "https://github.com/MandalorianBatman/austere-axi"
homepage: "https://mandalorianbatman.github.io/austere-axi/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
topics: ["agent", "artifacts", "axi", "cli", "openui", "review", "ai-agents", "annotation", "claude-code", "code-review"]
stars: 15
forks: 4
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-10-26T19:19:58Z"
lastCommitAt: "2026-12-29T17:59:42Z"
lastReleaseAt: "2026-11-11T21:01:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 56
maintainers: ["MandalorianBatman"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434831379/f3ee7214-cab6-44cd-ba8a-3a8c717b9d07"
---

# austere-axi

**Review what your AI coding agent proposes on a page you can click, instead of in a wall of chat text.**

**See it without installing anything:** [example pages](https://mandalorianbatman.github.io/austere-axi/gallery/) · [try it in your browser](https://mandalorianbatman.github.io/austere-axi/play/) · [website](https://mandalorianbatman.github.io/austere-axi/)

## The problem

Ask an AI coding agent (Claude Code, Codex, Cursor and the like) for a plan, a comparison or a change summary, and you get a long chat message. Reviewing it is slow:

- You must describe which part you mean ("the second option in the rollout table") before saying what is wrong.
- The agent guesses, often rewrites the whole answer, and you reread all of it to find what changed.
- A diagram or side-by-side comparison would make the decision easy; chat gives you paragraphs.
