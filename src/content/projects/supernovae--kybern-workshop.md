---
repo: "supernovae/kybern-workshop"
name: "kybern-workshop"
description: "Reproducible model experiments. Run, inspect, fork, extend"
readmeQualityOk: true
url: "https://github.com/supernovae/kybern-workshop"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 47
forks: 7
openIssues: 3
closedIssues: 21
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-13T15:21:29Z"
lastCommitAt: "2026-12-28T13:51:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 37
maintainers: ["supernovae"]
openGraphImageUrl: "https://opengraph.githubassets.com/7eb019cc40e30ef2c2202ce138552307c742282916b4c05b5d6f696006a4afb0/supernovae/kybern-workshop"
---

**Kybern Workshop** holds the experiment recipes we run with **[Kybern Model Lab](https://github.com/supernovae/model-lab)**: dataset locks, tokenizer configs, model `RunConfig` files, `try` changes, and the recorded outputs of each run. Use them to see exactly what we ran, repeat a run on your own hardware, or copy a recipe and test your own idea.

We publish everything we record, including negative and inconclusive results: an experiment's predictions are written before it runs, and its results are filled in afterwards whichever way they go. Small models are easier to understand when you can see where they go wrong.

A few things to know before you start:

- You only need this repository and Lab to run the recipes.
- We don't publish model weights. A reproduction trains its own model and gets its own run IDs.

---

## Find an experiment

Open the [experiment directory](https://github.com/supernovae/kybern-workshop/blob/HEAD/experiments/README.md) to choose a study by question and get directly to its configurations, native commands, and results. Standalone studies have top-level entries; the model families below hold their own training recipes.
