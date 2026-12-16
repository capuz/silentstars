---
repo: "lazyscribe/lazyscribe"
name: "lazyscribe"
description: "Lightweight, lazy model experiment logging"
readmeQualityOk: true
url: "https://github.com/lazyscribe/lazyscribe"
homepage: "http://lazyscribe.github.io/lazyscribe/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["experiments", "python", "machine-learning"]
stars: 8
forks: 3
openIssues: 14
closedIssues: 29
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2022-02-14T14:10:58Z"
lastCommitAt: "2026-12-16T16:24:14Z"
lastReleaseAt: "2025-02-18T21:43:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 79
maintainers: ["ak-gupta", "jdawang", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2c22766754df2cffd88f3b354721963f3862e1ce84de6634e255d632557bac0/lazyscribe/lazyscribe"
---

# Lightweight, lazy experiment logging

``lazyscribe`` is a lightweight package for model experiment logging. It creates a single JSON
file per project, and an experiment is only added to the file when code finishes (errors won't
result in partially finished experiments in your project log).

``lazyscribe`` also has functionality to allow for multiple people to work on a single project.
You can merge projects together and update the list of experiments to create a single, authoritative
view of all executed experiments.

# Installation

Python 3.11 and above is required. Use `pip` to install:
```console
$ python -m pip install lazyscribe
```

# Basic Usage

The basic usage involves instantiating a ``Project`` and using the context manager to log
an experiment:

```python
import json

from lazyscribe import Project

project = Project(fpath="project.json")
with project.log(name="My experiment") as exp:
    exp.log_metric("auroc", 0.5)
    exp.log_parameter("algorithm", "lightgbm")
```

You've created an experiment! You can view the experimental data by using ``list``:

```python
print(json.dumps(list(project), indent=4))
```
