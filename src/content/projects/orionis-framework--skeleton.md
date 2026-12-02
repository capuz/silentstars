---
repo: "orionis-framework/skeleton"
name: "skeleton"
description: "⚡Orionis Framework Skeleton"
readmeQualityOk: true
url: "https://github.com/orionis-framework/skeleton"
homepage: "https://github.com/orionis-framework/skeleton"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [57, 26]
stars: 13
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2024-09-17T22:49:25Z"
lastCommitAt: "2026-12-01T23:55:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 85
undervaluedScore: 48
maintainers: ["rmunate"]
openGraphImageUrl: "https://opengraph.githubassets.com/79aab5a1c9e9fd4d04761d70eb10a818cc02791a2b0c94e52d186e89ae6149ff/orionis-framework/skeleton"
---

# Orionis Application Skeleton

Use this project to build a Python application with Orionis Framework. It requires Python 3.14 or later and supports Orionis 1.x (`>=1.0,<2.0`).

## Getting started

From the project root, install the dependencies with uv and list the commands available in your application.

```shell
uv sync
uv run orionis list
```

On first startup, Orionis creates a local `.env` file and generates an `APP_KEY` if one is missing. Keep this key across restarts. Consult `.env.reference` for the available settings and add the overrides your application needs to `.env`.

## Running the tests

```shell
uv run orionis test
```

The example test checks that the application and its directory service resolve the same project root. Add your application's tests in `tests/`.

## Documentation

- [Orionis guides](https://docs.orionis-framework.com/)
- [Framework API reference](https://api.orionis-framework.com/)
