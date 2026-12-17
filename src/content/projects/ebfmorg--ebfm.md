---
repo: "EBFMorg/EBFM"
name: "EBFM"
description: "EBFM dummy in Python with YAC instructions for coupling to Elmer/Ice and ICON"
readmeQualityOk: true
url: "https://github.com/EBFMorg/EBFM"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 33
closedIssues: 40
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2025-09-04T06:15:32Z"
lastCommitAt: "2026-12-17T11:27:44Z"
lastReleaseAt: "2026-07-07T15:06:23Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 87
undervaluedScore: 70
maintainers: ["BenjaminRodenberg", "ClemensSchannwell", "RMShur"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0ddfd2dc21bc1f0c27d00d59750447649f7eb454fcbbdcbebb83012e9387fd5/EBFMorg/EBFM"
---

# Energy balance and firn model (EBFM)

This repository provides a Python implementation of an energy balance and firn model (EBFM).

Using YAC, this model can be coupled to other models.

## Basic installation

### Create virtual environment

You can use an arbitrary location to create your virtual environment.
A common choice is `.venv`. In the following, we will use `$VENV` as a placeholder and the path to the virtual environment `.venv` should be set as follows:

```sh
export VENV=/path/to/your/environment/.venv
```

If you do not already have a virtual environment, you can create one using the following commands, which will additionally install the necessary dependencies specified in `pyproject.toml`:

```sh
python3 -m venv $VENV
source $VENV/bin/activate
```

Check if your virtual environment is activated. You should see the name within parentheses just before your command prompt, in this case it should say `(.venv)`.
