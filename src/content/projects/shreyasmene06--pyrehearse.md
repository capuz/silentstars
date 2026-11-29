---
repo: "shreyasmene06/pyrehearse"
name: "pyrehearse"
description: "Test your Python upgrade before you ship it. Rehearse dependency and test migrations across Python versions."
readmeQualityOk: true
url: "https://github.com/shreyasmene06/pyrehearse"
homepage: "https://pypi.org/project/pyrehearse/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["package", "version-control", "bash", "python", "python-script", "shell", "shell-script"]
stars: 100
forks: 38
openIssues: 19
closedIssues: 107
watchers: 0
contributors: 24
recentReleases: 1
createdAt: "2025-11-08T17:34:24Z"
lastCommitAt: "2026-11-29T12:24:16Z"
lastReleaseAt: "2026-11-29T11:49:12Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 74
undervaluedScore: 36
maintainers: ["shreyasmene06", "github-actions[bot]", "amanyadavkr098-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9a6461a790751b28bb2cf284132efde03949e7872dc870fe599020960562fd9/shreyasmene06/pyrehearse"
discussionCount: 0
---

# PyRehearse

**Test your Python upgrade before you ship it.** PyRehearse compares project tests across Python versions and verifies proposed dependency fixes. It also manages side-by-side Python installs and virtual environments.

## Overview

Formerly published as `pyvm-updater`. Use `pyrehearse` for new commands. The `pyvm` alias, existing configuration and data paths, and plugin imports remain supported. See the [release history](https://github.com/shreyasmene06/pyrehearse/blob/main/docs/RELEASE_HISTORY.md) for older versions.

**Documentation**: [Installation Guide](https://github.com/shreyasmene06/pyrehearse/blob/main/docs/INSTALL.md) | [Quick Start](https://github.com/shreyasmene06/pyrehearse/blob/main/docs/QUICKSTART.md) | [Quick Reference](https://github.com/shreyasmene06/pyrehearse/blob/main/docs/QUICK_REFERENCE.md)

## Rehearse a Python upgrade

`pyrehearse migrate` tests the same commit on two Python versions and can verify a candidate lockfile if the original pins fail. In this Pastas run, Python 3.13 was missing a compatible wheel. Changing three pins let the same 25 upstream tests pass.
