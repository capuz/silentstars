---
repo: "HarleyCoops/Dakota1890"
name: "Dakota1890"
description: "Using GRPO and a modified compositional reward function to train an opensource model on the 1890 Dakota Dictionary"
readmeQualityOk: true
url: "https://github.com/HarleyCoops/Dakota1890"
language: "HTML"
languages: ["HTML"]
languagePcts: [97]
topics: ["grpo", "low-resource-languages", "post-training", "reinforcement-learning", "rlvr", "dakota-language"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 12
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-02-20T16:33:06Z"
lastCommitAt: "2026-12-29T14:37:55Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 68
maintainers: ["dependabot[bot]", "HarleyCoops", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/936169493/27fa2434-3ab9-46c8-8993-c74920f6b554"
---

# Can INTELLECT-4 learn Dakota1890?

In 1890, Stephen Return Riggs’s *A Dakota-English Dictionary* went to press. In 2026, we put entries from the archive in front of a language model running on a Raspberry Pi 5. **How much of a language’s structure can a model infer from dictionary entries and a few grammatical rules?**

Dakota1890 turns the archive into questions a model can attempt and answers we can check against the page. We extracted **24,224 entries**, grouped them into **12,135 word families** and collected **1,497 extraction records**, including **697 grammar records**.

Take *ćaġa*. Riggs gives both “ice” and “to freeze, become ice.” In a [paired lookup](https://github.com/HarleyCoops/Dakota1890/blob/HEAD/docs/experiments/dakota-single-04/#what-changed-with-dictionary-evidence), we asked Prime Intellect’s INTELLECT-4 for the noun, then reversed the entries and asked again. The model switched from B to A and chose **“ice” both times**. The noun label was visible. Could it use the same kind of evidence to build a sentence?
