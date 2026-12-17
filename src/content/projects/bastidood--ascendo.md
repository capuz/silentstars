---
repo: "BastiDood/ascendo"
name: "ascendo"
description: "A harness-agnostic evaluation framework for statistically significant results. Supports Claude Code and Codex plugin marketplaces and agent skills."
readmeQualityOk: true
url: "https://github.com/BastiDood/ascendo"
homepage: "https://ascendo.run/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["agent-skills", "claude", "evals", "codex"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-11-03T09:03:17Z"
lastCommitAt: "2026-12-17T22:53:28Z"
lastReleaseAt: "2026-12-16T00:14:02Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["BastiDood"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1444045245/04b82326-6e05-4dd9-b647-c94fc34343eb"
---

# Ascendo

_Ascendo is a harness-agnostic offline evaluation framework for statistically significant results._

> **Caution**
>
> **Ascendo is still highly experimental.** Minor releases in the `0.x` series can introduce breaking changes to the layout and contents of `.ascendo/` directories, CLI flags, configuration keys + values, report formats, and harness adapter defaults.

Many eval harnesses (such as [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals), [Mastra](https://mastra.ai/docs/evals/overview), and [`eve eval`](https://eve.dev/docs/evals)) compare pass counts and mean scores against fixed thresholds. None of them tests whether a change in score indeed exceeds the noise of a nondeterministic agent. Each case also gets a fixed number of runs; nothing checks whether that number is enough. Anecdotally, agents then loop over insignificant feedback that model variance alone explains. In practice, that means spending more time and tokens (money!) looping on nothing-burgers.
