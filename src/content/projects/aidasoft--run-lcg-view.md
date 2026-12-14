---
repo: "AIDASoft/run-lcg-view"
name: "run-lcg-view"
description: "GitHub Action to execute user code on top of an LCG view"
readmeQualityOk: true
url: "https://github.com/AIDASoft/run-lcg-view"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 5
forks: 4
openIssues: 1
closedIssues: 2
watchers: 4
contributors: 8
recentReleases: 0
createdAt: "2021-02-04T13:41:33Z"
lastCommitAt: "2026-12-14T10:03:25Z"
lastReleaseAt: "2026-07-24T14:28:54Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 68
undervaluedScore: 48
maintainers: ["dependabot[bot]", "tmadlener"]
openGraphImageUrl: "https://opengraph.githubassets.com/894fba2173aaad08771f4b825d568faa19464df1bc879c5643490fefae47194a/AIDASoft/run-lcg-view"
---

# GitHub Action: aidasoft/run-lcg-view
[](https://github.com/AIDASoft/run-lcg-view/actions/workflows/coverity.yml)

This GitHub Action executes user payload code inside a LCG view environment, specified by the user.

## Instructions

### Prerequisites
This action depends on the user to call the companion action `uses: cvmfs-contrib/github-action-cvmfs@v2` (or a more recent version) before using `uses: aidasoft/run-lcg-view@v4`, which will install CVMFS on the node. GitHub Actions currently do not support calling the action `github-action-cvmfs` from within `run-lcg-view`, this needs to be done explicitly by the user.

### Example

You can use this GitHub Action in a workflow in your own repository with `uses: aidasoft/`.

A minimal job example for GitHub-hosted runners of type `ubuntu-latest` is part of this repository's actions:

https://github.com/AIDASoft/run-lcg-view/blob/master/.github/workflows/basic.yml#L7-L15
