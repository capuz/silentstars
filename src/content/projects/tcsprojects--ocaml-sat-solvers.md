---
repo: "tcsprojects/ocaml-sat-solvers"
name: "ocaml-sat-solvers"
description: "SAT Solvers For OCaml"
readmeQualityOk: true
url: "https://github.com/tcsprojects/ocaml-sat-solvers"
language: "OCaml"
languages: ["OCaml", "C"]
languagePcts: [66, 21]
stars: 6
forks: 3
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 4
recentReleases: 2
createdAt: "2013-05-31T03:22:30Z"
lastCommitAt: "2026-12-07T10:33:26Z"
lastReleaseAt: "2026-12-07T07:42:59Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 96
undervaluedScore: 70
maintainers: ["muldvarp"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ca4d840a533bdd973905aeab39aa84736bd0c36e96af00f87ad577815c9a5fb/tcsprojects/ocaml-sat-solvers"
---

ocaml-sat-solvers
==================

Copyright (c) 2008-2026

This library contains an abstraction layer for integrating SAT Solvers into OCaml.

It is developed and maintained by:
- (c) Oliver Friedmann, University of Munich (http://oliverfriedmann.de)
- (c) Martin Lange, University of Kassel (http://carrick.fmv.informatik.uni-kassel.de/~mlange/)

It provides one interface to many SAT solvers:

- **Any IPASIR solver**, loaded at runtime from a shared library: CaDiCaL
  directly; CryptoMiniSat, Glucose, Lingeling, PicoSAT, MiniSat 2.x and the
  Z3 theorem prover through the adapters ("shims") in `ipasir-shims/`.
  [IPASIR](https://github.com/biotomas/ipasir) is the standard C interface of
  the SAT competition's incremental track. No solver is needed at build time,
  and several can be used side by side.
- **MiniSat 2.2** through the opam package `minisat`, if it is installed
  when this library is built.
- **InternalSAT**, a small DPLL solver written in OCaml (no dependencies;
  only suitable for small problems).
