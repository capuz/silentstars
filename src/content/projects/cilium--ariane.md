---
repo: "cilium/ariane"
name: "ariane"
description: "GitHub App for triggering Cilium CI workflows"
readmeQualityOk: true
url: "https://github.com/cilium/ariane"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 16
forks: 6
openIssues: 3
closedIssues: 1
watchers: 0
contributors: 19
recentReleases: 0
createdAt: "2025-10-21T17:40:14Z"
lastCommitAt: "2026-11-30T15:20:38Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 82
undervaluedScore: 62
maintainers: ["renovate[bot]", "nebril", "HadrienPatte"]
openGraphImageUrl: "https://opengraph.githubassets.com/681716dcfcf48cd2fecfaa4d24afb1401b08680005f83fa674fb1959db07e303/cilium/ariane"
fundingLinks: ["CUSTOM:cilium.io/enterprise"]
---

# Ariane

GitHub App for triggering workflows based on trigger phrases found in PR comments, and marking desired workflows successful in merge groups, to be used for Cilium CI.

## There are emojis under my comment!? What does it mean?

- 👀: processing has started, associated workflows and their dependencies will be checked and then triggered.
- 👍: dependencies are currently running, associated workflows will be triggered automatically afterwards.
- 😕: dependencies check failed, usually this means you need to trigger them manually with another trigger phrase. Associated workflows will be triggered afterwards.
- 🚀: associated workflows were triggered.

If there are no emojis under your comment, or there is only 👀, it might mean that Ariane functions are disrupted. Please report on Slack if that happens to you.
