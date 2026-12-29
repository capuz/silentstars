---
repo: "turibe/swi-prolog-z3"
name: "swi-prolog-z3"
description: "Using Z3 as a constraint solver inside SWI Prolog"
readmeQualityOk: true
url: "https://github.com/turibe/swi-prolog-z3"
language: "Prolog"
languages: ["Prolog", "C"]
languagePcts: [57, 42]
stars: 7
forks: 1
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2024-01-02T16:45:42Z"
lastCommitAt: "2026-12-29T17:04:55Z"
lastReleaseAt: "2026-12-27T15:21:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 73
maintainers: ["turibe"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac64ddf0a06fc2cdc57029ac6ba51713196292eae1795d214be2d55c320f85a4/turibe/swi-prolog-z3"
---

# swi-prolog-z3

Code to use Z3 as a constraint solver inside SWI Prolog, for a CLP(CC) implementation.
Supports much of Z3: propositional logic, equality, integer and real arithmetic (nonlinear too, with
exact irrational values in models), bit vectors, IEEE floating point, strings and regular
expressions, arrays, uninterpreted functions and sorts, enumeration sorts, algebraic datatypes, and
quantifiers; and finding unsat cores, minimal explanations and relaxations of conflicting constraints, optimization, timeouts, and SMT-LIB2
import and export. [FUTURE-WORK.md](https://github.com/turibe/swi-prolog-z3/blob/HEAD/FUTURE-WORK.md) lists what could come next, and
[CHANGELOG.md](https://github.com/turibe/swi-prolog-z3/blob/HEAD/CHANGELOG.md) has the release notes.

With the high-level API in `z3.pl`, Z3 works like a Prolog constraint solver: each formula is added to
the solver incrementally, and is removed again when Prolog backtracks. This lets you search for
solutions to a query, that is, for values of its Prolog variables, in the usual Prolog way.
