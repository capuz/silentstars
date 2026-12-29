---
repo: "imharrisonking/canopy"
name: "canopy"
description: "Package for rooftop segmentation from satellite imagery using U-Net and ResNet architectures"
readmeQualityOk: true
url: "https://github.com/imharrisonking/canopy"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["computer-vision", "deep-learning", "deep-neural-networks", "instance-segmentation"]
stars: 14
forks: 1
openIssues: 4
closedIssues: 17
watchers: 2
contributors: 1
recentReleases: 7
createdAt: "2023-11-19T11:54:11Z"
lastCommitAt: "2026-12-29T10:25:29Z"
lastReleaseAt: "2026-12-28T20:58:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 73
maintainers: ["imharrisonking", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/42f14de9bff29a119885a874984da2522383d91436d0bfd6a26a78d057fa1223/imharrisonking/canopy"
---

# Canopy

Canopy prepares SpaceNet 2 satellite imagery and building labels, trains segmentation models, and is developing area-based solar PV screening. The current reproducible baseline and workflow status are documented in the [project manual](https://github.com/imharrisonking/canopy/blob/HEAD/docs/CONTENTS.md), and step-by-step walkthroughs live under [tutorials](https://github.com/imharrisonking/canopy/blob/HEAD/tutorials/README.md).

## Development setup

Use uv 0.13 or newer. The project uses Python 3.15; uv can install it if needed.

```sh
uv python install 3.15
uv sync --extra workflows
uv run python -c 'import canopy'
uv run ruff format --check .
uv run ruff check .
uv run --extra workflows pytest tests
uv build
```

The Python distribution is `canopy-geo` because `canopy` is already taken on PyPI. In Python, use `import canopy`.
