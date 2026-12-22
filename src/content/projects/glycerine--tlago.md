---
repo: "glycerine/tlago"
name: "tlago"
description: "Go port of TLA+ https://github.com/tlaplus/tlaplus, the TLC model checker."
readmeQualityOk: true
url: "https://github.com/glycerine/tlago"
language: "Go"
languages: ["Go", "TLA"]
languagePcts: [51, 46]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-18T19:42:16Z"
lastCommitAt: "2026-12-22T20:18:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 27
maintainers: ["glycerine"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cd239f7b1496076bed13ceab17cd3f2e372712e4df50cfc66de7cf9f517ecf6/glycerine/tlago"
---

# tlago

`tlago` parses TLA+ modules, checks their semantics with the Go port of SANY,
and runs the TLC model checker. The executable includes the standard modules
and bundled CommunityModules. Ordinary model checking runs without Java.

**Alpha release.** Exhaustive checking, simulation, liveness, counterexample
traces, checkpoint recovery, and distributed roles are implemented.
**Full Java TLC parity has not been established.** The
[test inventory](https://github.com/glycerine/tlago/blob/HEAD/tlc/TODO_TEST_PORT.md) records translations for 1,260 of 1,269
Java test-method contexts. This measures translation coverage. Some tests
remain unreconciled, and long stress tests are excluded from routine runs.
Distributed roles use native Go protocols and require matching tlago builds.
See [ALPHA.md](https://github.com/glycerine/tlago/blob/HEAD/ALPHA.md) for limitations and how to report discrepancies.

The optional [refinement checker](#refinement-with-hidden-variables) adds
finite-state temporal hiding (`\EE`) to tlago.

## Get started

With Go 1.26 or newer, run these commands from the repository root.
