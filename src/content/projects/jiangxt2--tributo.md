---
repo: "jiangxt2/Tributo"
name: "Tributo"
description: "Ray-native ML SDK for distributed data, training, verified model bundles, and batch/online inference"
readmeQualityOk: true
url: "https://github.com/jiangxt2/Tributo"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 6
forks: 1
openIssues: 4
closedIssues: 67
watchers: 1
contributors: 3
recentReleases: 8
createdAt: "2026-07-28T07:29:19Z"
lastCommitAt: "2026-12-29T13:41:21Z"
lastReleaseAt: "2026-12-29T13:04:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 63
maintainers: ["jiangxt2", "dependabot[bot]", "Chang-Tong"]
openGraphImageUrl: "https://opengraph.githubassets.com/137cd3d7dd298b14a00c09953f84fd45f6c16a24ca3634e5a21580dd434de906/jiangxt2/Tributo"
discussionCount: 0
---

Tributo validates machine learning requests, selects registered implementations,
and publishes verifiable model bundles. Ray executes distributed data
processing, training, tuning, and inference.

## Local Studio

Use [Studio with Docker](https://tributo.readthedocs.io/en/releases-2.4.0/studio/#run-with-docker) to train on built-in
data and inspect predictions. The CPU image includes the web app, Server,
SDK and local Ray runtime. Studio uses SQLite and starts Ray on demand.

To run directly from a checkout with Python 3.12 or 3.13, uv and Node.js 22.22.2:

```bash
npm --prefix studio ci
npm --prefix studio run build
uv run --project server --locked tributo-server studio --studio-dist studio/dist
```

The image and the default Server installation include four algorithms.
In the checkout, add `--extra full` before
`tributo-server studio` for all nine. Each has a local Covertype example.

[Use your own CSV or Parquet data](https://tributo.readthedocs.io/en/releases-2.4.0/studio/#train-on-your-own-data)
to prepare separate inputs, train a classifier and download predictions.

## SDK quick start

Install the Tributo 2.4.0 source release with uv and Python 3.12 or 3.13:
