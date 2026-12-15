---
repo: "delip/autorubric"
name: "autorubric"
description: "A Python library encapsulating best practices for rubric-based evaluation of LLM/VLM outputs using AI judges such as LLMs and decision models."
readmeQualityOk: true
url: "https://github.com/delip/autorubric"
homepage: "https://autorubric.org/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 78
forks: 5
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-03-03T21:40:52Z"
lastCommitAt: "2026-12-15T17:02:11Z"
lastReleaseAt: "2026-12-06T01:44:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 47
maintainers: ["delip"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b09cbd95af41a75e8c2494dfedc6cb0bed382d15017fbf5bca8834fcdc7d1e5/delip/autorubric"
---

# AutoRubric

A Python library for evaluating text outputs against weighted criteria using AI judges such as LLMs and decision models.

```bibtex
  @inproceedings{rao2026autorubric,
        title={Autorubric: A Unifying Framework for Rubric-Based LLM Evaluation on Non-Verifiable Tasks},
        author={Delip Rao and Chris Callison-Burch},
        booktitle={Conference on Language Modeling (COLM)},
        year={2026},
        eprint={2603.00077},
        archivePrefix={arXiv},
        url={https://arxiv.org/abs/2603.00077},
  }
```

---

## Installation

```bash
pip install autorubric
```

[Decision-model judges](https://autorubric.org/docs/cookbook/decision-models/) from OpenAI, Gemini and OpenRouter need no extra, only the provider's key (`OPENAI_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`). For TypeSafe's Jev, install the TypeSafe extra and set its key:

```bash
pip install 'autorubric[typesafe]'
export TYPESAFE_API_KEY=your_key_here
```

To install every optional extra at once:

```bash
pip install 'autorubric[all]'
```
