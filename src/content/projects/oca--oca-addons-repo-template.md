---
repo: "OCA/oca-addons-repo-template"
name: "oca-addons-repo-template"
description: "OCA Repository Template"
readmeQualityOk: true
url: "https://github.com/OCA/oca-addons-repo-template"
language: "Jinja"
languages: ["Jinja"]
languagePcts: [83]
topics: ["copier-template", "hacktoberfest"]
stars: 98
forks: 143
openIssues: 4
closedIssues: 99
watchers: 28
contributors: 280
recentReleases: 0
createdAt: "2020-05-18T09:00:01Z"
lastCommitAt: "2026-12-07T14:03:42Z"
lastReleaseAt: "2021-10-15T16:27:50Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 91
undervaluedScore: 52
maintainers: ["sbidoul", "etobella", "moylop260"]
openGraphImageUrl: "https://opengraph.githubassets.com/78daf5e0d5ed7d967fc89d3a2bed12658f9169a1d57113f7b69ece76c18bbc0a/OCA/oca-addons-repo-template"
fundingLinks: ["GITHUB:https://github.com/OCA"]
---

# OCA Addons Repo Template

This is a template created to make easier the task of maintaining OCA addon
repositories.

## Why?

We have dozens of repos. Most of them look the same, and most of them need
specific-but-similar configurations for CI, code quality, dependency management, etc.

We need a place where to evolve those things and push them automatically everywhere
else.

This is that place.

## How to use?

This is a template. It is based on [Copier](https://github.com/pykong/copier), go there
to read its docs to know how it works.

Quick answer to bootstrap a new repo:

```bash
# Install copier and pre-commit if missing
pipx install copier
pipx install pre-commit
pipx ensurepath
# Clone this template and answer its questions
copier copy https://github.com/OCA/oca-addons-repo-template.git some-repo
# Commit that
cd some-repo
git add .
pre-commit install
pre-commit run -a
git commit -am 'Hello world 🖖'
```

Quick answer to update a repo:
