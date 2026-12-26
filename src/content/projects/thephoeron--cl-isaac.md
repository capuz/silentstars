---
repo: "thephoeron/cl-isaac"
name: "cl-isaac"
description: "Optimized Common Lisp version of Bob Jenkins' ISAAC-32 and ISAAC-64 algorithms, fast cryptographic random number generators."
readmeQualityOk: true
url: "https://github.com/thephoeron/cl-isaac"
homepage: "http://thephoeron.github.io/cl-isaac/"
language: "Common Lisp"
languages: ["Common Lisp"]
languagePcts: [100]
topics: ["common-lisp", "cryptography", "isaac-32", "isaac-64", "prng"]
stars: 27
forks: 11
openIssues: 3
closedIssues: 7
watchers: 2
contributors: 4
recentReleases: 6
createdAt: "2013-10-16T20:01:12Z"
lastCommitAt: "2026-12-26T12:01:20Z"
lastReleaseAt: "2026-12-26T12:02:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "release_machine"]
healthScore: 93
undervaluedScore: 67
maintainers: ["claude", "thephoeron"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e8dc389ae2492a39fd856e1ec3ab913efa915d24a66ff9e84a27a12d245e82b/thephoeron/cl-isaac"
---

# CL-ISAAC

Optimized Common Lisp library of Bob Jenkins' ISAAC-32 and ISAAC-64 algorithms, fast cryptographic random number generators: Indirection, Shift, Accumulate, Add, and Count. Available in Quicklisp.

The C reference implementations are available at:

http://burtleburtle.net/bob/rand/isaacafa.html

This Common Lisp version is roughly as fast as Jenkins' optimised *rand.c* when compiled with SBCL.

## CHANGELOG

All notable changes to this project are documented in [CHANGELOG.md](https://github.com/thephoeron/cl-isaac/blob/HEAD/CHANGELOG.md)

## ISSUES

If you find any bugs, please report them at: https://github.com/thephoeron/cl-isaac/issues

## USAGE

Make sure you have the latest Quicklisp distribution. Include CL-ISAAC as a dependency in your system definition, or evaluate `(ql:quickload "cl-isaac")` from the REPL.

Make a seeded context, then draw random numbers from it. A random 128-bit session ID, as 32 hexadecimal digits:

```lisp
(defparameter *isaac-ctx* (isaac:init-kernel-seed))
(format nil "~32,'0x" (isaac:rand-bits *isaac-ctx* 128))
;; e.g. "078585213B0EF01B1B9BECB291EF38F0"
```
