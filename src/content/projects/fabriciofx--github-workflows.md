---
repo: "fabriciofx/github-workflows"
name: "github-workflows"
description: "Repository for GitHub Workflows"
readmeQualityOk: true
url: "https://github.com/fabriciofx/github-workflows"
language: "Makefile"
languages: ["Makefile", "M4"]
languagePcts: [25, 21]
stars: 5
forks: 2
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-05-05T14:50:27Z"
lastCommitAt: "2026-12-13T18:15:10Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 80
maintainers: ["fabriciofx", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2d74c5b723bdbef06c67adcc279b255a872d9c93fa47a2f71d3017bfafc6740/fabriciofx/github-workflows"
---

# GitHub Workflows

Collection of scripts to perform GitHub workflows.

## Introduction

Very often, we need a GitHub workflow script to perform Continuous Integration
(CI) of our software. This repository provides a set of scripts to assist with
this task.

## Usage

Simply copy the desired script file from this repository to the
`.github/workflows` directory of your repository. Note that some adjustments may
be necessary, such as changing the artifact name or customizing certain
parameters.

## Workflows

List of available GitHub workflows:

## All

### Action Lint

`action-lint` checks workflow files for issues.
For more information, see [actionlint](https://github.com/rhysd/actionlint).

### Markdown Lint

`markdown-lint` checks Markdown files (`*.md`, `*.markdown`) using
[markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2).
For more information, see
[markdownlint-cli2-action](https://github.com/DavidAnson/markdownlint-cli2-action).

### YAML Lint

`yaml-lint` checks YAML files (`*.yml`, `*.yaml`) using
[yamllint](https://github.com/adrienverge/yamllint). To more information, see
[action-yamllint](https://github.com/reviewdog/action-yamllint).
