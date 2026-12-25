---
repo: "vaibhavkarve/normal-form"
name: "normal-form"
description: "A Python package for working with Conjunctive Normal Form (CNFs) and Boolean Satisfiability (SAT)"
readmeQualityOk: true
url: "https://github.com/vaibhavkarve/normal-form"
homepage: "https://vaibhavkarve.github.io/normal-form/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["clause", "cnf", "logic", "python3", "sat", "sat-solver"]
stars: 5
forks: 0
openIssues: 5
closedIssues: 38
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-08-27T16:15:16Z"
lastCommitAt: "2026-12-25T03:56:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 81
maintainers: ["vaibhavkarve", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c3a4933cd3884a2ea5713e5d8916d1b9fac6073bcedd0a3473d00849bf83016/vaibhavkarve/normal-form"
---

The original library was written by hand. Every new feature and idea is still chosen and shaped by a person.<br>
      AI now writes most new code, and a person reviews every line before it is merged.

This Python package is brought to you by [Vaibhav Karve](https://vaibhavkarve.github.io) and
[Anil N. Hirani](https://faculty.math.illinois.edu/~hirani/), Department of Mathematics,
University of Illinois at Urbana-Champaign.

`normal-form` recognizes variables, literals, clauses, and CNFs. The package implements an
interface to easily construct CNFs and SAT-check them via third-party libraries
[MiniSat](http://minisat.se/), [PySAT](https://pysathq.github.io/) and, optionally,
[z3](https://github.com/Z3Prover/z3).

**Test your SAT code with it.** If you write a SAT solver, a CNF encoding or a feature built
on a SAT solver, `normal-form` generates random test formulas whose answer is known in
advance, as [Hypothesis](https://hypothesis.readthedocs.io) strategies, and checks your
results exactly. See [Test your SAT code](#test-your-sat-code) below and the
[Testing SAT code guide](https://vaibhavkarve.github.io/normal-form/testing-sat-code/).
