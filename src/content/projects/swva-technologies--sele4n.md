---
repo: "swva-technologies/seLe4n"
name: "seLe4n"
description: "A capability-based microkernel written in Lean 4"
readmeQualityOk: true
url: "https://github.com/swva-technologies/seLe4n"
homepage: "https://sele4n.org"
language: "Lean"
languages: ["Lean"]
languagePcts: [82]
topics: ["formal-verification", "functional-programming", "kernel", "lean4", "microkernel"]
stars: 24
forks: 3
openIssues: 14
closedIssues: 9
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-14T06:09:24Z"
lastCommitAt: "2026-12-15T16:57:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 51
maintainers: ["claude", "hatter6822", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/efc8731aa1a2c749338a294c504d5a4c46a354caeccd8cee99fa8adc647091bb/swva-technologies/seLe4n"
---

A microkernel written in Lean 4 with machine-checked proofs, inspired by the
    Created thoughtfully with the help of:
    claude :robot: :heart: :robot: codex

---

## What is seLe4n?

seLe4n is a microkernel built from the ground up in Lean 4. Every kernel
transition is an executable pure function, and every invariant is checked by
the Lean kernel: the production proof surface has zero `sorry` and zero
`axiom`. The same Lean code is compiled to native code and linked, with a
small Rust hardware layer, into the kernel image that boots on the target.

The project keeps seL4's capability-based security model and, increasingly,
seL4's user-visible ABI, while using Lean to prove more about it and to harden
it where seL4 leaves a gap. The full specification is
[`docs/spec/SELE4N_SPEC.md`](https://github.com/swva-technologies/seLe4n/blob/HEAD/docs/spec/SELE4N_SPEC.md); the items below are
pointers into it.
