---
repo: "Cody-W-Tucker/Cognitive-Assistant"
name: "Cognitive-Assistant"
description: "Create adaptive, value-driven AI that aligns actions with long-term purpose, fostering human growth, ethical coherence, and transformative societal impact."
readmeQualityOk: true
url: "https://github.com/Cody-W-Tucker/Cognitive-Assistant"
homepage: "https://cody-w-tucker.github.io/Cognitive-Assistant/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [46, 31]
stars: 11
forks: 2
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-10-21T19:19:55Z"
lastCommitAt: "2026-12-16T01:02:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 77
maintainers: ["Cody-W-Tucker"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7594ea7e406fda3097dd2726870eb876caeaa332622e59b6a45f37690879488/Cody-W-Tucker/Cognitive-Assistant"
discussionCount: 0
---

# Cognitive-Assistant

Cognitive-Assistant is the one place everything that shapes how agents work
is built, shipped and evaluated. See [STRATEGY.md](https://github.com/Cody-W-Tucker/Cognitive-Assistant/blob/HEAD/STRATEGY.md).

Its persona layer preserves the reason behind persona changes so a person's
guidance survives the next model; see [persona/STRATEGY.md](https://github.com/Cody-W-Tucker/Cognitive-Assistant/blob/HEAD/persona/STRATEGY.md).

## Run it in a harness

Ask the agent to start, resume, or replay your persona interview. The
`persona-interview` skill runs the workflow through completion or a blocker.

Operators: load `persona-interview` from `.agents/skills/` and run it from a private
prompts repository, which receives everything the interview produces (see
[Workspaces](https://github.com/Cody-W-Tucker/Cognitive-Assistant/blob/HEAD/docs/src/persona/workspaces.md)). `persona-interview` runs the workflow driver,
delegates bounded work to subagents, and gates each stage with the CLI doctor.
See [Getting Started](https://github.com/Cody-W-Tucker/Cognitive-Assistant/blob/HEAD/docs/src/persona/getting-started.md) for the driver and message budget.
