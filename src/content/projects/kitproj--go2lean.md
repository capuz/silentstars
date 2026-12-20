---
repo: "kitproj/go2lean"
name: "go2lean"
description: "Translate Go to Lean 4 to make formally verifiable Go programs"
readmeQualityOk: true
url: "https://github.com/kitproj/go2lean"
language: "Lean"
languages: ["Lean", "Go"]
languagePcts: [51, 48]
topics: ["golang", "lean4"]
stars: 21
forks: 4
openIssues: 48
closedIssues: 307
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-07T00:59:51Z"
lastCommitAt: "2026-12-20T09:36:19Z"
lastReleaseAt: "2026-12-13T03:37:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 51
maintainers: ["alexec"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eb7c2349ad07d31a1ffaf3874d5262965c741200ce81533d518f3380741dfd3/kitproj/go2lean"
---

# go2lean

`go2lean` puts proofs around your Go code, so that a coding agent can change it without breaking what you specified.

You write the specification as `//lean:` comments next to the code you already have. The file stays ordinary Go. `go2lean` translates each function into Lean 4, and Lean checks a proof of its contract for every input. Run `go2lean check` in CI, and a change that breaks a contract fails the build.

## Why use it

Agents write code faster than anyone can review it, and tests only check the inputs someone thought of. A proof covers all of them. Put contracts on the code where a bug is costly and the inputs are hard to enumerate: parsers, validators, authorization checks, schedulers, concurrency. Then let the agent work.
