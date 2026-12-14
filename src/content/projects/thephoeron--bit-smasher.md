---
repo: "thephoeron/bit-smasher"
name: "bit-smasher"
description: "Common Lisp library for handling bit vectors, bit vector arithmetic, and type conversions."
readmeQualityOk: true
url: "https://github.com/thephoeron/bit-smasher"
homepage: "https://thephoeron.github.io/bit-smasher/"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [100]
topics: ["common-lisp", "bit-vector", "type-conversion", "binary-arithmetic", "unsigned-integers", "binary"]
stars: 56
forks: 6
openIssues: 5
closedIssues: 1
watchers: 5
contributors: 5
recentReleases: 1
createdAt: "2014-06-22T23:27:00Z"
lastCommitAt: "2026-12-14T19:54:57Z"
lastReleaseAt: "2026-12-14T19:56:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 36
maintainers: ["claude", "thephoeron"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cb22060842b9fd3c04582897d9ef8b0f8528d088110ba75c8ca1cf5599ba1f4/thephoeron/bit-smasher"
---

# BIT-SMASHER

Common Lisp library for handling bit vectors, bit vector arithmetic, and type conversions.

Available in Quicklisp as of July 2014 release.

Documentation available at: https://thephoeron.common-lisp.dev/bit-smasher/

### Supported Platforms

Release 1.1.0 passes all 31 of its tests in continuous integration
(GitHub Actions, Ubuntu 24.04, x86-64, checked on 2026-12-14) on:

- SBCL 2.6.11 (binary release from sbcl.org)
- Clozure CL 1.14 (linuxx8664)
- ECL 26.3.27 (built from its release source)
- ABCL 1.9.2 (on OpenJDK 17.0.21.1)
- Clasp 3.0.1 (built from its release source)
- CLISP 2.49.93+ (Ubuntu's package, `1:2.49.20210628.gitde01f0f-3.1build3`,
  built from a Git snapshot; CLISP's last release, 2.49, is from 2010)
- CMUCL 21f (32-bit x86 binary release)

Only SBCL's result decides whether a CI run passes; each of the others shows
its own pass or fail. GCL is not tested, because Quicklisp does not support it.

Locally, 1.1.0 also *compiles without warning* and passes all tests on SBCL
2.6.11 and ECL 21.2.1 (x86-64 Linux).
