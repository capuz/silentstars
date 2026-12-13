---
repo: "aedev-tools/adobe-agent-skills"
name: "adobe-agent-skills"
description: "AI agent skills for Adobe After Effects automation — describe what you want, and we'll generate and execute the code."
readmeQualityOk: true
url: "https://github.com/aedev-tools/adobe-agent-skills"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
stars: 122
forks: 7
openIssues: 0
closedIssues: 0
watchers: 6
contributors: 2
recentReleases: 0
createdAt: "2026-02-03T21:17:19Z"
lastCommitAt: "2026-12-13T18:15:15Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 14
maintainers: ["aedev-tools"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf7a07d9001c199a973bce5f69339b1eca5b6a88394017841ef13b0f02aa81eb/aedev-tools/adobe-agent-skills"
---

# Adobe Suite Skills

AI agent skills for creative tools. Start with After Effects automation — describe what you want in natural language, and Claude Code (or other agents) will generate and execute the code for you.

Built by [aedev.tools](https://aedev.tools)

```bash
npx skills add aedev-tools/adobe-agent-skills
```

---

## What it does

- **Reads your project** — understands your comps, layers, properties, keyframes, and expressions
- **Generates and runs ExtendScript** — you describe what you want, it writes and executes the code
- **Covers the full AE workflow** — layers, keyframes, expressions, effects, compositions, assets, and rendering
- **Preview bulk edits** — inspect a rename before applying it. File writes, renders and cache purges can’t be undone with Cmd+Z.

## Example prompts

```
"Animate the table rows in one by one with a slide-up and fade, staggered 0.12s apart"
```

```
"Add a drop shadow to every text layer in this comp and set them all to multiply"
```

```
"Create a lower-third with a background bar, text, and a line accent — animate it sliding in from the left"
```

```
"Find all missing footage in this project and tell me which comps are affected"
```
