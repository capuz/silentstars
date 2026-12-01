---
repo: "Flow-Research/workstream"
name: "workstream"
description: "Workstream is governed contribution infrastructure for coordinating, verifying, and recording work performed by humans, AI agents, or both. It transforms project-defined tasks, immutable submissions, deterministic checks, and authorized review into trusted ContributionRecord facts that applications, organizations, and economic systems can consume."
readmeQualityOk: true
url: "https://github.com/Flow-Research/workstream"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai", "ai-agents", "ai-governance", "evaluation"]
stars: 15
forks: 8
openIssues: 7
closedIssues: 88
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-06-03T16:16:11Z"
lastCommitAt: "2026-12-01T11:56:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 53
maintainers: ["Abiorh001", "abiorh-claw"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7f80a7e0b797f8767a3d74ff5b87f6ee46ab7ca4546c4bcc9ac4c747912b5f7/Flow-Research/workstream"
---

# Workstream

Workstream is software that manages work done by people, AI agents, or both.
It checks submitted work and makes a permanent record of the result.

A project sets the rules for its work. A contributor does a task and submits
the result. Workstream checks the result against the project rules. When the
work is accepted, Workstream makes a record that shows who did what, under
which rules, and with what result. Other systems can then use that record.
For example, a payment system can use it to pay the contributor.

Workstream is two things:

- **A shared protocol.** The protocol is the set of rules for valid work. It
  defines how tasks are assigned, how work is submitted, checked, and reviewed,
  and which records are made.
- **The software that applies those rules.** This repository contains that
  software.

The protocol does not yet have a separate, versioned specification or a
conformance test suite. That work is still to be done. For more information,
see [Protocol And Implementation](https://github.com/Flow-Research/workstream/blob/HEAD/docs/protocol-and-implementation.md).

## How Workstream works

Each piece of work goes through these steps:
