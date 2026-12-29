---
repo: "rochecompaan/patchmill"
name: "patchmill"
description: "Patchmill is an agent-driven software factory"
readmeQualityOk: true
url: "https://github.com/rochecompaan/patchmill"
homepage: "https://patchmill.dev"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [75, 20]
topics: ["ai", "software-development", "software-engineering", "software-factory"]
stars: 27
forks: 5
openIssues: 72
closedIssues: 196
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-05-24T14:23:46Z"
lastCommitAt: "2026-12-29T17:38:49Z"
lastReleaseAt: "2026-06-03T14:49:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 47
maintainers: ["rochecompaan", "patchmill-release-please-bot[bot]", "mkrisher"]
openGraphImageUrl: "https://opengraph.githubassets.com/acbb7a7e8bf0e558aadbac2d4f64edbfdf00f62270bf0f837dd9d557e634860a/rochecompaan/patchmill"
---

Patchmill turns issues in your issue tracker into pull requests. It uses an AI
coding agent ([Pi](https://github.com/earendil-works/pi)) to read an issue,
write a design and a plan, write the code, and open a pull request. You review
and merge the pull request.

You can change how the agent does its work. Skills (Markdown instruction files
for the agent) define how it triages, plans, codes, reviews, and collects
evidence. Patchmill installs a default set of skills in your repository. You can
edit them, or point Patchmill at your own skills. The Patchmill program itself
only starts the agent, tracks the issue, and checks the result.

Patchmill runs on your computer, in a clone of your repository. It works with
GitHub through the `gh` CLI, and with Forgejo or Gitea through the `tea` CLI.

Read the full documentation at **[patchmill.dev](https://patchmill.dev)**.

## How Patchmill works

You decide which issues the agent can work on. Patchmill then moves each issue
through these steps:
