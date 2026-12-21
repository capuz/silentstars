---
repo: "jeong-sik/masc"
name: "masc"
description: "MASC - Multi-Agent Shared Context"
readmeQualityOk: true
url: "https://github.com/jeong-sik/masc"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [77]
topics: ["agents", "harness", "ai", "llm", "ocaml", "tui"]
stars: 5
forks: 1
openIssues: 5
closedIssues: 9627
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-01-18T04:00:31Z"
lastCommitAt: "2026-12-21T14:26:11Z"
lastReleaseAt: "2026-09-17T16:46:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 77
maintainers: ["jeong-sik"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fbf3680a445092ace89a696d5b15450cdfc5caf266067c87766888dd2731fac/jeong-sik/masc"
---

**Autonomous workflows: patch events into AI agents that remember their work.**
MASC (Multi-Agent Shared Context) runs on your own machine. A **Keeper** is a
persistent agent with a history, instructions, a model and a sandbox. You build
a workflow in the **Patchbay** the way you patch a modular synthesizer. An event
is an output jack. A Keeper, or a group of Keepers, is an input. The cable
between them decides who wakes and when. What a Keeper produces is another
output, so the next step is one more cable.

Suppose a build fails overnight. A signed webhook wakes the Keeper that
investigates failures. When it submits a fix, the Task goes to a reviewer who
is not the author. Open **Lanes** in the morning, follow the signal to that
Keeper's chat, then open **Work** to see what it submitted and who verified it.
For routine updates, leave a note for the next turn without waking anyone.
