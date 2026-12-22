---
repo: "nflverse/nflreadpy"
name: "nflreadpy"
description: "python port of nflreadr package for loading nflverse data"
readmeQualityOk: true
url: "https://github.com/nflverse/nflreadpy"
homepage: "https://nflreadpy.nflverse.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["nfl", "nfl-analytics", "nflverse", "python", "sports-analytics"]
stars: 259
forks: 42
openIssues: 9
closedIssues: 24
watchers: 8
contributors: 8
recentReleases: 1
createdAt: "2025-09-08T14:14:42Z"
lastCommitAt: "2026-12-22T08:56:29Z"
lastReleaseAt: "2026-12-22T08:39:47Z"
status: "thriving"
tags: []
healthScore: 73
undervaluedScore: 32
maintainers: ["mrcaseb", "tanho63", "dhruv11-d"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c0a1af4906095207012fd6d33e0013d7e772c5f0699ff273ed90a79d928fe83/nflverse/nflreadpy"
---

# nflreadpy <a href='https://nflreadpy.nflverse.com'><img src='https://raw.githubusercontent.com/nflverse/nflreadpy/HEAD/docs/assets/logo.png' align="right" width="25%" min-width="120px" /></a>

)](https://nflreadpy.nflverse.com/)

A Python package for downloading NFL data from nflverse repositories. This is a
Python port of the popular R package [nflreadr](https://github.com/nflverse/nflreadr),
designed to provide easy access to NFL data with caching, progress tracking, and
modern Python conventions.

## Features

- Compatible API with nflreadr R package
- Fast data loading with Polars DataFrames
- Intelligent caching (memory or filesystem)
- Progress tracking for large downloads

## Install

Install the latest release from PyPI with:

```bash
# Using uv (recommended)
uv add nflreadpy

# Using pip
pip install nflreadpy
```

You can also install the latest development version from GitHub with:

```bash
# Using uv (recommended)
uv add nflreadpy@git+https://github.com/nflverse/nflreadpy

# Using pip
pip install nflreadpy@git+https://github.com/nflverse/nflreadpy
```
