---
repo: "kubeflow/testing"
name: "testing"
description: "Test infrastructure and tooling for Kubeflow."
readmeQualityOk: true
url: "https://github.com/kubeflow/testing"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 60
forks: 100
openIssues: 15
closedIssues: 352
watchers: 19
contributors: 207
recentReleases: 0
createdAt: "2018-01-31T13:45:52Z"
lastCommitAt: "2026-12-29T13:48:46Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 83
undervaluedScore: 40
maintainers: ["tariq-hasan", "uberstoic", "jaiakash"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f4639f27e54a26e4bf8eba330bee05aea4277ae18af1581cf7d9f7b63e8dde7/kubeflow/testing"
---

# Kubeflow Testing

This repository hosts shared CI building blocks for the Kubeflow community: reusable GitHub Actions
and scripts that any Kubeflow Subproject can consume from its own `.github/workflows` or `Makefile`.
The goal is to reduce duplication across Kubeflow repositories and to give the maintainers one place
to align on CI best practices.

## Common Scripts

The following scripts are available.

### Checking license headers

Every source file needs the Apache 2.0 header from `hack/boilerplate/`. New files must use the
year-less header (`Copyright The Kubeflow Authors.`). The verifier rejects a hardcoded year on
files added relative to the base branch.

Run this script as follows:

```bash
python hack/boilerplate/boilerplate.py --base-ref master
```

Vendored third-party code that must keep its upstream license header can be skipped with
`--exclude`, which takes a Python regular expression matched (with `re.search`) against each
file's repository-relative path. Repeat the flag for multiple patterns:

```bash
python hack/boilerplate/boilerplate.py --base-ref main \
  --exclude '^third_party/' \
  --exclude '^internal/starrocks/mysqldriver/'
```
