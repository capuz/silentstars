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
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-01T06:29:44Z"
lastCommitAt: "2026-12-07T10:33:01Z"
lastReleaseAt: "2026-11-02T10:19:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 40
maintainers: ["airstand"]
openGraphImageUrl: "https://opengraph.githubassets.com/a4a95e492de1ae5512efea8e4c5ef7ab8e223a344ed7fa5cf57c53cc5dbf039f/prufyx/prufyx"
---

# Prufyx

**Deterministic upgrade checks for Kubernetes and CNCF projects.**

Prufyx checks a planned upgrade against upstream evidence and returns
`PASS`, `BLOCKED`, or `UNKNOWN`. Every rule cites the exact upstream commit,
file, and line range it relies on, and says how it was established.

Of the 311 active rules shipped today, 268 with basis `reviewed`, 43 with basis `mechanical`. A `reviewed` rule was established by a person who read the cited upstream evidence. A `mechanical` rule was derived from upstream source by an extractor program that is re-run and checked before the rule is accepted; no person reviewed it rule by rule. The 348 release-line attestations and served-API lists are separate records: 348 with basis `mechanical`.

Each rule states which way it was established, and
you can limit a `scan` to the ways you trust (by default `scan` uses every
basis except `lead`; `--require-basis reviewed` keeps only rules a person
reviewed). Prufyx evaluates locally and offline, uploads nothing, and a
deterministic engine computes every verdict: no model runs on your machine. When the
evidence does not decide the question, the answer is `UNKNOWN`, not a guess.
