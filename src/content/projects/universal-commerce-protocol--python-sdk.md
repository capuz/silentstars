---
repo: "Universal-Commerce-Protocol/python-sdk"
name: "python-sdk"
description: "The official Python SDK for UCP"
readmeQualityOk: true
url: "https://github.com/Universal-Commerce-Protocol/python-sdk"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 89
forks: 58
openIssues: 0
closedIssues: 16
watchers: 8
contributors: 26
recentReleases: 0
createdAt: "2026-01-06T09:11:20Z"
lastCommitAt: "2026-12-16T09:11:38Z"
lastReleaseAt: "2026-08-27T16:04:19Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 96
undervaluedScore: 47
maintainers: ["FanouZeng-TT", "damaz91", "gsmith85"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef1dee35590e2efbf633b022e337338eb48bcbde16ac534b9a6084e23349a387/Universal-Commerce-Protocol/python-sdk"
---

## Overview

This repository contains the Python SDK for the
[Universal Commerce Protocol (UCP)](https://ucp.dev). It provides Pydantic
models for UCP schemas, making it easy to build UCP-compliant applications in
Python.

### UCP Version Compatibility

Starting with the `2026-08-25` UCP specification release, PyPI releases use
spec-aligned `YYYYMMDD.MINOR.PATCH` versioning (for example, `20260825.0.0` for
UCP `2026-08-25`), while `main` tracks the `draft` UCP schema (`0.0.0.dev0`)
pinned in [`ucp-lock.json`](https://github.com/Universal-Commerce-Protocol/python-sdk/blob/HEAD/ucp-lock.json):
