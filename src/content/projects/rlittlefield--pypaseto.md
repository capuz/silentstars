---
repo: "rlittlefield/pypaseto"
name: "pypaseto"
description: "PASETO for Python"
readmeQualityOk: true
url: "https://github.com/rlittlefield/pypaseto"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["paseto", "jwt", "token"]
stars: 107
forks: 13
openIssues: 7
closedIssues: 8
watchers: 3
contributors: 4
recentReleases: 3
createdAt: "2018-03-08T08:10:21Z"
lastCommitAt: "2026-12-05T19:41:56Z"
lastReleaseAt: "2026-12-05T19:44:04Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 91
undervaluedScore: 41
maintainers: ["rlittlefield"]
openGraphImageUrl: "https://opengraph.githubassets.com/db75bff784bd492538faaa8989ee3901b26d46935438e0d3cebdcb539674ca41/rlittlefield/pypaseto"
---

PASETO Tokens for Python
========================

This is an unofficial implementation of
[PASETO: Platform-Agnostic Security Tokens](https://paseto.io/) for Python.

PASETO versions supported: v2 (deprecated), v3, and v4.

**Use v4 for new projects** (or v3 if you need NIST-approved algorithms).
PASETO v2 is deprecated by the specification; pypaseto still verifies and
creates v2 tokens but emits a `DeprecationWarning`, and v2 support will be
removed in a future major release.

Installation
------------

    pip install paseto

Python 3.10 or newer is required. All cryptographic dependencies ship as
wheels (libsodium is bundled in PyNaCl), so no system libraries are needed.

Usage
-----

Build tokens with `paseto.Builder` and read them with `paseto.Parser`. These
follow the API of [paragonie/paseto](https://github.com/paragonie/paseto),
the reference implementation, and are secure by default:
