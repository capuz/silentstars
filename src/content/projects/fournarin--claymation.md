---
repo: "fournarin/claymation"
name: "claymation"
description: "Draw something and it comes alive in clay. A stop-motion clay kit for three.js, with a skill for your coding agent."
readmeQualityOk: true
url: "https://github.com/fournarin/claymation"
homepage: "https://fournarin.github.io/claymation/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["agent-skills", "claude-code", "claude-skills", "claymation", "codex", "creative-coding", "procedural-animation", "stop-motion", "threejs", "webgl"]
stars: 52
forks: 4
openIssues: 2
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-12-11T07:48:09Z"
lastCommitAt: "2026-12-28T12:17:06Z"
lastReleaseAt: "2026-12-28T05:02:12Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 89
undervaluedScore: 40
maintainers: ["fournarin", "flaviomartil"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1492355998/c19f4932-8d42-43ad-aeaa-0de4e45ad043"
discussionCount: 0
---

claymation is a clay kit for three.js, with a skill that teaches your coding agent to use it. Describe a scene, and the agent sculpts it, lights it, animates it twelve poses a second and renders the video. Every shape is made in code, with no downloaded models and no video AI.

Good for launch loops, page heroes, greetings, title letters and small games.

```bash
npx skills add fournarin/claymation
```

It works in Claude Code, Codex, Cursor and [many others](https://github.com/vercel-labs/skills). You need Node 22.20 or newer, and ffmpeg for video. Then ask for something:

> A clay cat asleep on a windowsill while rain runs down the glass, as a 6 second loop.

In our [test runs](https://github.com/fournarin/claymation/blob/HEAD/evals/README.md) a scene took an agent 3 to 21 minutes. Those runs are all published, misses included.
