---
repo: "ogamita/clautolisp"
name: "clautolisp"
description: "clautolisp: an AutoLISP / Visual LISP specification, implementation and conformance test suite in Common Lisp; run and test CAD scripts outside AutoCAD and BricsCAD. Mirror of gitlab.com/ogamita/clautolisp."
readmeQualityOk: true
url: "https://github.com/ogamita/clautolisp"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [96]
topics: ["autocad", "autolisp", "bricscad", "common-lisp", "debugger", "front-end", "lisp", "lisp-compiler", "lisp-dialect", "lisp-interpreter"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-26T23:07:18Z"
lastCommitAt: "2026-12-29T00:11:39Z"
lastReleaseAt: "2026-06-01T21:18:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 61
maintainers: ["informatimago"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5b77420cc4701f8a7ee8364f75e6531a4f4334a0842efde7726471488cabca5/ogamita/clautolisp"
---

# clautolisp

`clautolisp` is organized as three coordinated subprojects:

1. formalize a standard-level AutoLISP / Visual LISP specification document;
2. develop an AutoLISP implementation in Common Lisp, intended in particular as a development, validation, and testing tool.
3. build `autolisp-test`, a conformance-oriented test suite for AutoLISP implementations and host profiles.

## Purpose

AutoLISP and Visual LISP are important Lisp dialects in the CAD world, but they do not have a single unified language standard comparable to the Common Lisp HyperSpec.

This project addresses that gap through three coordinated subprojects:

- specification work:
  define a structured, source-backed, version-aware reference specification for AutoLISP / Visual LISP;
- implementation work:
  build a portable Common Lisp implementation that can execute and test AutoLISP code while making dialect, host, and compatibility choices explicit.
- conformance-testing work:
  build a specification-oriented test corpus and harness that can be run against `clautolisp` and real AutoLISP implementations to produce versioned test reports.
