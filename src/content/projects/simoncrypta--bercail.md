---
repo: "simoncrypta/bercail"
name: "bercail"
description: "Built to be herded: hand off the jobs, let agents work side by side in their own worktrees, and review each one as it lands."
readmeQualityOk: true
url: "https://github.com/simoncrypta/bercail"
homepage: "https://bercail.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["herdr", "agentic-ide", "agentic-workflow", "omarchy", "herdr-integration", "pstack", "worktrunk", "herdr-layout"]
stars: 23
forks: 1
openIssues: 14
closedIssues: 107
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-07-05T21:54:48Z"
lastCommitAt: "2026-12-29T00:02:31Z"
lastReleaseAt: "2026-10-30T02:58:12Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 52
maintainers: ["simoncrypta"]
openGraphImageUrl: "https://opengraph.githubassets.com/470731b99c9353db639a9f85df855ae741ce85e8af0a25ebc8139d2743ecc263/simoncrypta/bercail"
---

# bercail

**Run several AI coding agents in parallel and see where you’re needed.**

## The bigger idea

Five agents can write code at once. You still have to understand what
you’re shipping, one change at a time.

Bercail is built around that constraint. You define what a good result looks
like. Agents work in parallel and bring back changes you can inspect, along
with the evidence that they work. Shep, your coordinator, keeps track of
who’s working, who needs a decision, and what’s ready for review.

You spend your time deciding what to build, weighing trade-offs, and
reviewing the result. **You should be able to explain why a change belongs
in your project, even if you didn’t write a line of it.**

## Quick start

```bash
curl -fsSL https://bercail.dev/install.sh | bash
```

Bercail runs on [Herdr](https://herdr.dev) with a ChatGPT plan, a Claude plan, or both.

[Finish setup](#finish-setup) · [See what the installer changes](https://github.com/simoncrypta/bercail/blob/HEAD/docs/install.md)

Current release: [v0.22.3](https://github.com/simoncrypta/bercail/releases/tag/v0.22.3).
