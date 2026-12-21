---
repo: "mtibben/orgit"
name: "orgit"
description: "orgit is a cli tool for organising and syncing git repositories in a consistent and fast way."
readmeQualityOk: true
url: "https://github.com/mtibben/orgit"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["devops", "git", "github", "gitlab", "go", "clone"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-07-12T01:58:17Z"
lastCommitAt: "2026-12-21T19:51:19Z"
lastReleaseAt: "2024-07-18T23:52:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["mtibben"]
openGraphImageUrl: "https://opengraph.githubassets.com/28ec729136ed5482d8c69a57af77e633f5340fe0da2198dce4ee2ad7b23b257d/mtibben/orgit"
---

# orgit

`orgit` is a cli tool for organising and syncing git repositories in a consistent and fast way.

## Why use `orgit`?

`orgit` streamlines cloning git repos to a consistent location, and keeping them up-to-date. It's useful for developers who work with a large number of repositories within GitHub or GitLab orgs.

`orgit`'s goals:
  * sensible defaults: you can use it immediately without any special setup or config
  * minimal config: it relies on the git CLI for all git operations, so all config that applies to git is respected
  * fast: it uses concurrency wherever possible to parallise API and git operations
  * small: a focussed feature-set, so it's easy to understand and use
  * it just works: interoperable with popular git hosting services

## How it works

`orgit` organises your git repositories in your workspace directory in a tree structure that mirrors the URL structure of the remote git repository. For example, if you have a git repository with the URL `https://github.com/my-org/my-repo`, then `orgit` will clone it into `$ORGIT_WORKSPACE/github.com/my-org/my-repo`.
