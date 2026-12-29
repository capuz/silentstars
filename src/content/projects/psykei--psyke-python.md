---
repo: "psykei/psyke-python"
name: "psyke-python"
description: "PSyKE: a (Python) platform for symbolic knowledge extraction"
readmeQualityOk: true
url: "https://github.com/psykei/psyke-python"
homepage: "https://psykei.github.io/psyke-python/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 21
forks: 7
openIssues: 30
closedIssues: 70
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2021-10-18T10:11:57Z"
lastCommitAt: "2026-12-29T17:06:37Z"
lastReleaseAt: "2021-12-06T17:45:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 44
maintainers: ["renovate[bot]", "MatteoMagnini"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/418445918/6cc41d9a-35b8-4e19-a215-f70fea1ce30e"
discussionCount: 2
---

**Turn a trained predictor into rules you can inspect and run.** PSyKE (Platform for Symbolic Knowledge Extraction) learns a simpler model from the predictions of a classifier or regressor. It exports Prolog clauses and lets you measure how closely the rules follow the original predictor.

[Documentation](https://psykei.github.io/psyke-python/) · [Iris example](https://github.com/psykei/psyke-python/blob/master/examples/iris_rules.py) · [Research guide](https://github.com/psykei/psyke-python/blob/master/RESEARCH.md) · [Cite PSyKE](https://github.com/psykei/psyke-python/blob/master/CITATION.md) · [Issues](https://github.com/psykei/psyke-python/issues)

## Install

Use **Python 3.11 or 3.12** in a virtual environment and **JDK 17** for the [tuProlog bridge](https://github.com/tuProlog/2ppy). Set `JAVA_HOME` to the JDK directory before starting Python.

```bash
python -m pip install "psyke==1.1.0"
```

See [pyproject.toml](https://github.com/psykei/psyke-python/blob/master/pyproject.toml) for dependency ranges.
