---
repo: "isaiahagi/cpu"
name: "cpu"
description: "research into high-performance, cpu-only llm inference"
readmeQualityOk: true
url: "https://github.com/isaiahagi/cpu"
language: "Python"
languages: ["Python"]
languagePcts: [69]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T03:25:27Z"
lastCommitAt: "2026-12-07T12:32:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["isaiahagi"]
openGraphImageUrl: "https://opengraph.githubassets.com/315b03f0770b13c4d76d560462c31fc0323a85fe0d50e5bccdf8a0096bd2a24c/isaiahagi/cpu"
---

## research

`cpu` is an independent research project about how fast a capable language model can write text on an ordinary computer processor, with no graphics card.

Our target is a sustained **40–50+ tokens per second** from models with 2–4 GB of weights, without a noticeable loss in reasoning, coding or instruction following.

We measure first and optimize second. Every measured number in this repository comes with the command that produced it, the raw data and the conditions it was measured under, with a few exceptions that are listed in [docs/HOW_WE_MEASURE.md](https://github.com/isaiahagi/cpu/blob/HEAD/docs/HOW_WE_MEASURE.md). A number that was calculated and not measured is labelled as calculated.

We look at memory bandwidth, mixture-of-experts models, sparse activation, ternary weights, CPU kernels and speculative decoding.
