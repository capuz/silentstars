---
repo: "yamafaktory/formal"
name: "formal"
description: "Lean 4 specs for any code, written by your coding agent. formal finds counterexamples, walks state machines, checks and writes proofs, and replays each proof your agent sends in an independent kernel. No model, no API key."
readmeQualityOk: true
url: "https://github.com/yamafaktory/formal"
homepage: "https://yamafaktory.github.io/formal/"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
topics: ["formal-verification", "lean4", "mathlib", "theorem-proving", "agent-skills", "github-actions", "lean", "model-checking", "rust", "coding-agents"]
stars: 38
forks: 1
openIssues: 1
closedIssues: 46
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-04-10T14:24:02Z"
lastCommitAt: "2026-12-15T17:01:51Z"
lastReleaseAt: "2026-11-23T12:24:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 53
maintainers: ["yamafaktory"]
openGraphImageUrl: "https://opengraph.githubassets.com/cc5e93d0a18ed921fdaaf5ff1d0376ab8888665439cde53414616c86a8930aaa/yamafaktory/formal"
---

# formal

**Lean 4 specs for any code, written by your coding agent. **formal** finds counterexamples,
walks state machines, checks and writes proofs, and replays each proof your agent sends in an
independent kernel. No model, no API key.**

Consider a function that applies a discount. One property states that, for every
non-negative price and every rate, the result lies between 0 and the price. Your agent
states this property as a Lean theorem and writes a proof. **formal** has Lean check the proof and
returns the verdict: verified, or rejected with Lean's first error and a hint.

Your agent writes the specification and its proofs in Lean. **formal** does the rest,
with no model and no API key:

- it checks proofs, in Lean processes that keep Mathlib loaded between checks,
- it retries a rejected proof with an automatic tactic chain, then a Mathlib premise
  search (`exact?`),
- it audits the axioms every accepted proof depends on,
- it caches every proof that passes, and
- it detects when the code changes under a property.

## How it works

Your agent makes three judgements before any Lean run:
