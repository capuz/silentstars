---
repo: "OliverHennhoefer/aberrant"
name: "aberrant"
description: "Online anomaly detection in Python: streaming models, transformer pipelines, drift & threshold policies, production tooling, and prequential evaluation."
readmeQualityOk: true
url: "https://github.com/OliverHennhoefer/aberrant"
homepage: "https://oliverhennhoefer.github.io/aberrant/"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["anomaly-detection", "online-ml", "stream-processing", "continual-learning", "streaming-data", "concept-drift", "data-science", "python", "graph-anomaly-detection", "iot"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 5
recentReleases: 4
createdAt: "2025-02-28T12:43:30Z"
lastCommitAt: "2026-12-26T20:39:23Z"
lastReleaseAt: "2026-12-07T12:42:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 83
maintainers: ["OliverHennhoefer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/940585230/c6a0956f-75f4-4ce5-8796-899441477923"
discussionCount: 0
---

---

**A stream has no training set, and what counts as normal keeps changing.**
aberrant's detectors have no `fit` step. Each one scores an event against what
it has learned so far, then learns from it. The steps around the detector work
the same way, one event at a time: preprocessing, alarm thresholds that adapt
with the scores, drift detection and evaluation. The base install depends on
NumPy alone.

Here `RollingMatrixProfile` reads seven months of New York taxi counts, one
half hour at a time. It starts with no history and never sees a label. The
five highest peaks of its score fall on the five events that the Numenta
Anomaly Benchmark labels in this stream. The next four, marked without a name,
fall on days the benchmark leaves unlabelled, such as Labor Day and Martin
Luther King Jr. Day.

  
  

## Installation

aberrant requires Python 3.12 or newer and is tested on CPython 3.12 to 3.14,
on Linux and Windows.

```bash
pip install aberrant
```
