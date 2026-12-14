---
repo: "LthreeC/pyruns"
name: "pyruns"
description: "A lightweight Python CLI for batch experiments:  auto-generate tasks from configs, run in parallel,  and track results with real-time monitoring."
originalDescription: "A lightweight Python CLI for batch experiments:  auto-generate tasks from configs, run in parallel,  and track results with real-time monitoring."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LthreeC/pyruns"
homepage: "https://lthreec.github.io/pyruns/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [66, 33]
topics: ["argparse", "experiment-manager", "experiment-tracking", "grid-search", "hyperparameter-tuning", "machine-learning", "python", "task-manager", "web-ui"]
stars: 40
forks: 2
openIssues: 0
closedIssues: 0
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2026-02-13T08:43:44Z"
lastCommitAt: "2026-12-14T09:39:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 45
maintainers: ["LthreeC", "1664178416"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1156949280/14ef54be-0aeb-4f0c-90b7-7c3f1e20a35c"
discussionCount: 0
---

# pyruns

[English](https://github.com/LthreeC/pyruns/blob/HEAD/README-en.md) | Simplified Chinese

**Runs automatically as soon as a GPU frees up, and lets you look up the parameters used at the time once it finishes.** Use `pyr exec` to submit existing training commands; they wait for a GPU in the background, and you can look up logs by task name or rerun them. Python-configured tasks also keep an input snapshot of each launch, so you can compare two experiments with `pyr diff`.

```bash
pyr exec -n baseline -d --gpu-queue 1-20GiB-70%-15s-2h \
  -c "python train.py --lr 0.0003 --seed 42"
```

It waits until 1 GPU has at least 20 GiB of free memory and a 70% idle rate, starts after the condition has held for 15 seconds, and queues for at most 2 hours. Run `pyr show baseline` to see what it is still waiting for. [See a real output sample and a parameter comparison example that runs on CPU](https://lthreec.github.io/pyruns/showcase)
