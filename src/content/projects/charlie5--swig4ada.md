---
repo: "charlie5/swig4ada"
name: "swig4ada"
description: "Provides a SWIG module to generate Ada bindings."
readmeQualityOk: true
url: "https://github.com/charlie5/swig4ada"
language: "Ada"
languages: ["Ada", "SWIG", "C++", "C"]
languagePcts: [27, 25, 21, 21]
stars: 10
forks: 0
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2016-06-27T19:07:49Z"
lastCommitAt: "2026-12-28T12:08:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 80
undervaluedScore: 64
maintainers: ["charlie5"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c52218a7b3b404a28f101541e2f7c3f6b4693677615b12bbb13def8b42f395c/charlie5/swig4ada"
---

Swig4Ada
========

Provides a SWIG module to generate Ada bindings.

The companion project 'cBound' (link below) provides bindings to several common C libraries
produced by Swig4Ada.

Dependencies
============

- GNAT and gprbuild.
- GMP library.
- PCRE2 library ('libpcre2-8').  SWIG has used PCRE2, not the original 'libpcre', since version 4.1.
- GMP Ada Binding ~ Available at https://github.com/charlie5/cBound

The test suite (optional) also requires:

- lace    ~ Available at https://github.com/charlie5/lace      (the 'lace_environ' project).
- aShell  ~ Available at https://github.com/charlie5/aShell
- Florist ~ The POSIX Ada binding ('lib_florist' project).
- gnatpp, and a GCC which provides C, C++ and the address sanitizer.

Install
=======
