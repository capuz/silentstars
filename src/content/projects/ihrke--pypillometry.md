---
repo: "ihrke/pypillometry"
name: "pypillometry"
description: "Pupillometry and eyetracking with python"
readmeQualityOk: true
url: "https://github.com/ihrke/pypillometry"
homepage: "https://ihrke.github.io/pypillometry/"
language: "Python"
languages: ["Python", "Jupyter Notebook", "AGS Script"]
languagePcts: [45, 35, 20]
topics: ["data", "data-analysis", "eye-tracking", "eyetracking", "pupillometry"]
stars: 39
forks: 17
openIssues: 3
closedIssues: 23
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2019-10-14T09:46:03Z"
lastCommitAt: "2026-12-01T11:55:39Z"
lastReleaseAt: "2023-08-08T11:46:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 62
maintainers: ["ihrke"]
openGraphImageUrl: "https://opengraph.githubassets.com/48553b1a5994234f41caac154e3628af0ac42cc419d4cb9944aa85856bf5f9bc/ihrke/pypillometry"
---

---

**pypillometry** reads recordings from eye trackers (e.g., Eyelink EDF files),
cleans them (blinks, artifacts, filtering), cuts them into event-related
segments and plots the results. Pupil size and gaze position of one or both
eyes are kept together in a single object, and every processing step is
recorded in the object's history.

## Installation

```bash
pip install pypillometry
```

pypillometry requires Python 3.11 or newer. See the
[installation guide](https://ihrke.github.io/pypillometry/getting_started/installation.html)
for the development version and conda environments.

## Quick example

From raw data to an event-related pupil response, using one of the bundled
example datasets:
