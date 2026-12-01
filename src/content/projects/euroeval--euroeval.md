---
repo: "EuroEval/EuroEval"
name: "EuroEval"
description: "The robust European language model benchmark."
readmeQualityOk: true
url: "https://github.com/EuroEval/EuroEval"
homepage: "https://euroeval.com"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["european", "evaluation-framework", "leaderboard", "llm", "nlp"]
stars: 206
forks: 70
openIssues: 203
closedIssues: 1226
watchers: 6
contributors: 44
recentReleases: 0
createdAt: "2021-07-17T16:50:37Z"
lastCommitAt: "2026-12-01T11:55:34Z"
lastReleaseAt: "2021-08-13T10:52:24Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero", "community_hub"]
healthScore: 97
undervaluedScore: 44
maintainers: ["saattrupdan", "TheAstroByte"]
openGraphImageUrl: "https://opengraph.githubassets.com/d5b912b24f8dc1e9b6cb45524b9ee1712a6161497100779ad2aff222f1e92670/EuroEval/EuroEval"
discussionCount: 32
---

<img
    src="https://raw.githubusercontent.com/EuroEval/EuroEval/main/gfx/euroeval.png"
    height="500"
    width="372"
>

### The robust European language model benchmark

(formerly known as ScandEval)

---

## Maintainer

- Dan Saattrup Smart ([@saattrupdan](https://github.com/saattrupdan),
  <dan.smart@alexandra.dk>)

## Installation and usage

See the [documentation](https://euroeval.com/python-package/) for more information.

## Reproducing the evaluation datasets

All datasets used in this project are generated using the scripts located in the
[src/scripts/dataset_creation](https://github.com/EuroEval/EuroEval/blob/HEAD/src/scripts/dataset_creation) folder. To reproduce a
dataset, run the corresponding script with the following command

```bash
uv run src/scripts/dataset_creation/<name-of-script>.py
```

Replace <name-of-script> with the specific script you wish to execute, e.g.,

```bash
uv run src/scripts/dataset_creation/create_allocine.py
```

## Contributors :pray:

A huge thank you to all the contributors who have helped make this project a success!
