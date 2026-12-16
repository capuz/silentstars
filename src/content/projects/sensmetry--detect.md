---
repo: "sensmetry/detect"
name: "detect"
description: "SysML v2 implementation of the DETECT tool by DEM&S"
readmeQualityOk: true
url: "https://github.com/sensmetry/detect"
homepage: "https://detect.syside.app"
language: "Python"
languages: ["Python"]
languagePcts: [94]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-12-01T13:27:04Z"
lastCommitAt: "2026-12-16T01:07:30Z"
status: "thriving"
tags: []
healthScore: 83
undervaluedScore: 71
maintainers: ["adam-layne-sensmetry", "fNBU", "htmerchant"]
openGraphImageUrl: "https://opengraph.githubassets.com/b8cc605d52928bccbdd8dfba3f84907f112b60bb1f08db23edd7a8493957abbb/sensmetry/detect"
---

# DETECT v2

A [NiceGUI](https://nicegui.io/) webapp and command line evaluator over the DETECT v2 SysML v2 models in `model/`, using [Syside Automator](https://docs.sensmetry.com/automator/).

The models are the source of truth. Use cases, questions, answers, help text, lifecycle phases, job series, criteria, requirements, their ordering and tool mappings are all read out of the models, so extending DETECT means editing the models rather than the Python.

## Running it

Syside needs a Pro licence as soon as it is imported, so each `uv run` command below needs one. Provide it through one of these environment variables:

- `SYSIDE_LICENSE_KEY`, holding the key itself
- `SYSIDE_LICENSE_FILE`, holding the path to a `.lic` certificate

Keep the licence out of this repository; `.gitignore` excludes `*.lic`.

Install [uv](https://docs.astral.sh/uv/getting-started/installation/), then:

```sh
uv sync
uv run python webapp_main.py      # webapp at http://localhost:8080, or on $PORT
uv run python detect.py           # command line, writes CSVs to Output/
uv run python -m pytest tests/    # tests
```

Running it this way needs no Docker.

The evaluator loads every `.sysml` file in `model/`.
