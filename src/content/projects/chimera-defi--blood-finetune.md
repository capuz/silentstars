---
repo: "chimera-defi/blood-finetune"
name: "blood-finetune"
description: "Bloodling: an open model that learned to write Blood. Scores, tasks and answers."
readmeQualityOk: true
url: "https://github.com/chimera-defi/blood-finetune"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-26T04:54:45Z"
lastCommitAt: "2026-12-28T16:13:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 42
maintainers: ["chimera-defi"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6e7c72c126ff2d234fdbf97940376e088ebd43e95bfbcc8b67e2a5af97db11c/chimera-defi/blood-finetune"
---

# Bloodling

**An open model that learned to write [Blood](https://github.com/anomalyco/blood), a programming language so new that AI models hardly know it. It went from 9 to 105 of 129 test tasks solved, one try each.** Without 7 tasks found [too close to training material](https://github.com/chimera-defi/blood-finetune/blob/HEAD/METHOD.md), it is 9 to 98 of 122.

[Scores](#scores) · [Tokens](#tokens) · [One real task](#one-real-task) · [Where it wins](#where-it-wins-and-where-it-doesnt) · [How](#how-it-was-made) · [Next](#whats-next) · [Try it](#try-it-and-tell-us-what-you-need) · [Details](#details)

Bloodling is [Inkling 2 Small](https://huggingface.co/thinkingmachines/Inkling-2-Small), an open model from [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-small/), fine-tuned on Blood code. Preview, 28 December 2026, round 4: it is strongest on single functions; whole programs are still weak. "Small" is part of the name: the model has 594 billion parameters, 17 billion of them active at a time, so it runs on several data-center GPUs, not on a laptop.
