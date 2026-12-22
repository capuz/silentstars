---
repo: "gap-packages/guava"
name: "guava"
description: "GAP package guava - computations relative to error-correcting codes"
readmeQualityOk: true
url: "https://github.com/gap-packages/guava"
homepage: "https://gap-packages.github.io/guava"
language: "GAP"
languages: ["GAP", "C"]
languagePcts: [73, 23]
stars: 21
forks: 7
openIssues: 7
closedIssues: 57
watchers: 4
contributors: 16
recentReleases: 0
createdAt: "2014-03-23T20:43:04Z"
lastCommitAt: "2026-12-22T12:58:47Z"
lastReleaseAt: "2026-02-16T23:27:51Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 94
undervaluedScore: 67
maintainers: ["osj1961", "fingolfin", "jamesjer"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d64d8cd94e52b0d466547f63c51402e80c9c7a08d0731e42fdb724972355e71/gap-packages/guava"
---

The GUAVA Coding Theory Package
-------------------------------

GUAVA is a package that implements coding theory algorithms
in  GAP.  With GUAVA, codes can be created and manipulated
and information about these codes can be calculated.

GUAVA consists of various files written in the GAP language,
and an external program from J.S. Leon for dealing with
automorphism  groups of codes and isomorphism testing
functions.  Several algorithms that need the speed are
integrated in the GAP kernel. Please send your bug reports
and feature requests to the issue tracker at the GUAVA Github
repository. For details, see the section "Bug reports" below.

For an overview of the history of the GUAVA project see the
file `HISTORY` in the main GUAVA package directory.

Installing GUAVA
----------------

A fresh installation of GAP 4.7 or higher will include Guava
automatically in the system `pkg` directory (typically
something like /usr/lib/gap4r7/pkg on unix machines.)  The
backtrack programs which compute code automorphism groups
may need to be compiled (see below).
