---
repo: "MelForze/Redposture"
name: "Redposture"
description: "Red-team CLI for auditing exposed services"
readmeQualityOk: true
url: "https://github.com/MelForze/Redposture"
homepage: "https://deepwiki.com/MelForze/Redposture"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-18T22:39:42Z"
lastCommitAt: "2026-12-29T22:48:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 61
maintainers: ["MelForze"]
openGraphImageUrl: "https://opengraph.githubassets.com/f5edf7939b7e28c83c79c0d7d7ff7fe30a8de045bdf4216305bb8637478fee2a/MelForze/Redposture"
---

# RedPosture

CLI for authorized audits of exposed services. It identifies products, verifies access, reads available inventory, discovers secrets, and checks a bundled offline CVE catalog. Python 3.12+; 32 audit modules plus `scan`, `spray` and exporter workflows.

## Install

Install the latest **published** release from [PyPI](https://pypi.org/project/redposture/):

```bash
pipx install redposture
redposture --version
```

For the current repository code, use `python -m venv .venv`, `source .venv/bin/activate`, then `python -m pip install -e .`. A local version change appears on PyPI only after a release is published.

## Usage

### Service discovery

`scan` identifies services on supplied targets using the selected modules.
`-t` accepts the same URLs, host:port entries, bare hosts and target files as
`spray`. Use `--module` with a comma-separated selection or `all`.

```bash
redposture scan -t targets.txt --module postgres,kafka,redis,grafana --no-color
redposture scan -t targets.txt --module all -f json -o services.json
```
