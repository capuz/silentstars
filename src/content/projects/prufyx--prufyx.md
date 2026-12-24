---
repo: "prufyx/prufyx"
name: "prufyx"
description: "Deterministic, offline Kubernetes and CNCF upgrade compatibility checker"
readmeQualityOk: true
url: "https://github.com/prufyx/prufyx"
language: "Go"
languages: ["Go"]
languagePcts: [96]
stars: 6
forks: 0
openIssues: 16
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-10-01T06:29:44Z"
lastCommitAt: "2026-12-24T10:34:43Z"
lastReleaseAt: "2026-12-20T20:07:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 48
maintainers: ["airstand"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4a95e492de1ae5512efea8e4c5ef7ab8e223a344ed7fa5cf57c53cc5dbf039f/prufyx/prufyx"
---

# Prufyx

**Deterministic upgrade checks for Kubernetes and CNCF projects.**

Prufyx checks a planned upgrade against upstream evidence and returns
`PASS`, `BLOCKED`, or `UNKNOWN`. Every rule cites the exact upstream commit,
file, and line range it relies on, and says how it was established.

The code, the rules and their sources are open. Every rule names the exact
source lines it rests on, and programs check that those lines are there: before
a change is accepted and again every night. One person, the maintainer, answers
for the project. See [How rules are checked](#how-rules-are-checked).

Of the 308 active rules shipped today, 262 with basis `reviewed`, 46 with basis `mechanical`. A `reviewed` rule was established by a person who read the cited upstream evidence. A `mechanical` rule was derived from upstream source by an extractor program that is re-run and checked before the rule is accepted; no person reviewed it rule by rule. The 411 release-line attestations and served-API lists are separate records: 411 with basis `mechanical`.
