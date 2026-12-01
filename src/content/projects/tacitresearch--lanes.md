---
repo: "tacitresearch/lanes"
name: "lanes"
description: "Lanes: an extended standard library and concurrent runtime for Lean 4"
readmeQualityOk: true
url: "https://github.com/tacitresearch/lanes"
language: "Lean"
languages: ["Lean"]
languagePcts: [95]
stars: 27
forks: 3
openIssues: 89
closedIssues: 207
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-11-26T06:24:08Z"
lastCommitAt: "2026-12-01T21:40:38Z"
lastReleaseAt: "2026-11-30T20:00:26Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 43
maintainers: ["claude", "nathanrs"]
openGraphImageUrl: "https://opengraph.githubassets.com/548d3e221a89d7e87d12788179102acc63056b97eb4c27579317344c852171a4/tacitresearch/lanes"
---

# Lean on Lanes

Build real programs in Lean, and prove them correct.

Lanes is a standard library and runtime for Lean 4. You write your logic as pure, deterministic
steps, and the runtime performs every effect: files, networking, storage, time and concurrency.
So the logic of a program can be tested, simulated, model-checked and proved, in the language it
is written in and on the code that runs. What is outside it, such as PostgreSQL or a payment
service, is a model the proofs assume, checked against the service, a stand-in or recorded runs.

It is for software that agents write and people must be able to trust. An agent can write code
faster than anyone can review it, so a program is built from pieces small enough to check.

> Status: early beta. What is missing is under [Status](#status).

## The idea

A Lanes program is a functional core in an imperative shell.
