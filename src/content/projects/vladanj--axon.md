---
repo: "VladanJ/axon"
name: "axon"
description: "Axon: an experimental programming language designed for LLM authors: contracts, effects, mutation testing, verified loops, Rust backend, and a benchmark against Rust"
readmeQualityOk: true
url: "https://github.com/VladanJ/axon"
language: "Python"
languages: ["Python", "NetLinx"]
languagePcts: [69, 25]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-27T00:21:15Z"
lastCommitAt: "2026-12-29T10:29:11Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 87
undervaluedScore: 47
maintainers: ["VladanJ"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473803409/17bd1858-631e-4572-b1d4-59dff9de34d8"
fundingLinks: ["GITHUB:https://github.com/VladanJ"]
---

# Axon: a programming language designed for an LLM author

*All the features LLMs like, none of the features that trouble them.*

Axon is a small working prototype: a human idea, designed by an AI (Claude Opus 5.5, DeepSeek
v4-Pro), guided by one of its main design principles: every decision is judged by "does this make
an LLM author more efficient or more correct?" Human readability has zero weight — except that it
sneaks back in indirectly, because LLMs are trained on human-readable code, so the surface syntax
looks like what they have seen. Human views are generated on demand (`axon.py render`).

The loop in 30 seconds: an LLM writes a first function with a slightly wrong precondition,
`prove` refutes it with the failing obligation and its line (`E_REQUIRES`, "recursive call
sum_to: requires"), one `sed` fixes the precondition, `prove` says `proved` over **all** inputs,
300 property tests + the unit test pass, `run` prints 55. (Recorded with asciinema, rendered with agg.)
