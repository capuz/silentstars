---
repo: "harmeling/kurt-lang"
name: "kurt-lang"
description: "A proof language in which a proof is readable, structured and automatically checked. Each line states one claim. Kurt checks every line and says why it holds, or which premise is missing. The rules of logic and mathematics are plain-text theory files written in Kurt."
readmeQualityOk: true
url: "https://github.com/harmeling/kurt-lang"
homepage: "https://www.kurt-lang.org"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["lean4", "logic", "mathematics-education", "natural-deduction", "proof-assistant", "proof-checker", "python", "theorem-proving"]
stars: 12
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-02T14:07:44Z"
lastCommitAt: "2026-12-12T21:26:53Z"
lastReleaseAt: "2026-10-11T01:35:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 48
maintainers: ["harmeling"]
openGraphImageUrl: "https://opengraph.githubassets.com/09d171be012ae4f261fbedc6d47f53d79425e5bda30ed8511fd61905f074fcc7/harmeling/kurt-lang"
discussionCount: 11
---

# Kurt

Kurt is a programming language for writing mathematical proofs in a form close to how people write
them — one claim per line, blocks for assumptions and cases — and a checker that tells you
immediately, line by line, whether each step follows. It is meant for students learning to prove
things, much like running tests while learning to program. Kurt has been developed by Stefan
Harmeling (TU Dortmund) since 2016.

**Status: 0.14, a public beta.** Kurt is used for teaching, but the language isn't frozen yet: a
proof written for 0.14 may need small changes for 1.0. `CHANGELOG.md` marks each such change as
"breaking" (for 0.14, e.g. operators are declared with `notation _+_ 60 60`, and the value `f(a)` of a
mapping has no sort of its own).
