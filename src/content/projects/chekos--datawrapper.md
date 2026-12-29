---
repo: "chekos/Datawrapper"
name: "Datawrapper"
description: "A light-weight wrapper for the Datawrapper API."
readmeQualityOk: true
url: "https://github.com/chekos/Datawrapper"
homepage: "https://datawrapper.readthedocs.io"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-visualization", "python"]
stars: 98
forks: 29
openIssues: 5
closedIssues: 164
watchers: 2
contributors: 16
recentReleases: 0
createdAt: "2019-12-11T18:18:06Z"
lastCommitAt: "2026-12-29T15:42:50Z"
lastReleaseAt: "2023-09-26T20:14:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 99
undervaluedScore: 52
maintainers: ["palewire", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/227431631/1bc81e00-20c4-11ea-80bc-38388168a1ef"
fundingLinks: ["GITHUB:https://github.com/chekos"]
discussionCount: 3
---

# datawrapper

A Python library for building, publishing and managing [Datawrapper](https://www.datawrapper.de/) charts.

Build a chart from a `pandas.DataFrame` with a class for its type, then create, publish, update, export and delete it through the Datawrapper API. There is a class for each chart type, from bar, line and scatter charts to tables and maps. You can also fetch a chart you already made, change it and save it.

Every chart above was made with this library. Pick one to see its code, or browse [the whole gallery](https://datawrapper.readthedocs.io/en/latest/gallery/index.html).

## Installation

Requires Python 3.11 or newer.

```bash
# With `uv` ...
uv add datawrapper

# or, if you prefer...
pip install datawrapper
```

## Quick start

You need a Datawrapper API token. [The quick start guide](https://datawrapper.readthedocs.io/en/latest/user-guide/quickstart.html) shows how to get one.
