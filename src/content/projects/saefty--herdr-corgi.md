---
repo: "saefty/herdr-corgi"
name: "herdr-corgi"
description: "Review agent-written pull requests by their architecture in Herdr, plus more mods for working with coding agents."
readmeQualityOk: true
url: "https://github.com/saefty/herdr-corgi"
homepage: "https://herdr.dev/gallery/?type=mods"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [78, 22]
topics: ["herdr", "herdr-layout"]
stars: 9
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-10T13:26:16Z"
lastCommitAt: "2026-12-01T09:06:51Z"
lastReleaseAt: "2026-11-14T09:44:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 49
maintainers: ["saefty"]
openGraphImageUrl: "https://opengraph.githubassets.com/91c3d7a17ac112a5185fa768e33e4663a0e8034a484ab68911bb58c662944f63/saefty/herdr-corgi"
---

## How a review goes

1. **Check the shape.** A map of the components the change touches, before and after. A dependency that runs the
   wrong way stands out before you read any code.
2. **Read it layer by layer.** Grouped by intent, riskiest first, each layer with what to check and sample values in
   the diff.
3. **Check security and resilience.** Where credentials and personal data end up, which permissions grow, and what
   breaks when a dependency is slow.
4. **Hand it back.** Your comments go to the agent that wrote the code. Fix agents work in their own worktree, and
   Verify checks each fix. A colleague's PR gets one GitHub review.

Map, walkthrough and reviewers run on Claude Code, and only when you click. Diff, comments and the views of callers,
infrastructure and schema changes need no model. Details in the
[PR review README](https://github.com/saefty/herdr-corgi-pr-review).

## Install in three steps

`enable` asks before it adds shortcuts to your `keys.json`. With `--all` it never touches `keys.json` unless you add
`--keys=merge`; otherwise it prints the shortcuts for you to add by hand. A key you already use is never rebound.
