---
repo: "gh-actions-governance/github-actions-requests"
name: "github-actions-requests"
description: "This repository is meant to hold the setup for requesting actions to be used internally"
readmeQualityOk: true
url: "https://github.com/gh-actions-governance/github-actions-requests"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [92]
stars: 13
forks: 14
openIssues: 10
closedIssues: 17
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2021-10-14T18:57:16Z"
lastCommitAt: "2026-12-11T19:55:55Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 71
undervaluedScore: 56
maintainers: ["rajbos", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e109c70d687e3aea7ca876e1202c8c3bfcbcdf2bbe732622224ec5755297241d/gh-actions-governance/github-actions-requests"
---

# GitHub Actions Requests
This repository is meant to hold the setup for requesting actions to be used internally, for example together with the [Internal Actions Marketplace](https://devopsjournal.io/blog/2021/10/14/GitHub-Actions-Internal-Marketplace).

# Process description
1. User creates a new issue in this repo
1. The review team gets a notification about the new issue (using this action: [issue-comment-tag](https://github.com/devops-actions/issue-comment-tag))
1. After manual review, the review team labels the issue with `security-check`
1. The workflow `Issue labeled security scan` is triggered, executing several automated checks.
1. A progress comment links to the request workflow run, and the results of all the checks are added back into the request issue. The run link opens the latest attempt when a workflow is rerun.
1. After reviewing the results and approving them, the action repo can be forked into your actions organization and users can start using them.
