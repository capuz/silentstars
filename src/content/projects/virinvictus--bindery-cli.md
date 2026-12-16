---
repo: "VirInvictus/bindery-cli"
name: "bindery-cli"
description: "Deterministic, epubcheck-gated EPUB repair with atomic Calibre library replacement, content auditing, and a Calibre import plugin."
readmeQualityOk: true
url: "https://github.com/VirInvictus/bindery-cli"
homepage: "https://virinvictus.github.io/codex/bindery/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["calibre", "cli", "ebook-tools", "ebooks", "epub", "epub-repair", "epubcheck", "python", "stdlib", "ebook"]
stars: 5
forks: 3
openIssues: 11
closedIssues: 124
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-06-09T22:11:22Z"
lastCommitAt: "2026-12-16T02:11:10Z"
lastReleaseAt: "2026-11-11T04:54:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 78
maintainers: ["VirInvictus", "baoxiaohanly-cmd", "Numxhaux"]
openGraphImageUrl: "https://opengraph.githubassets.com/f199f2a47a404f60540b35c46a422e4f6ea5d8abdb33aa426aa19e40646b9309/VirInvictus/bindery-cli"
fundingLinks: ["GITHUB:https://github.com/VirInvictus", "LIBERAPAY:https://liberapay.com/bdkl"]
---

**Status: stable (1.0).** The flag surface is additive from here. New opt-in flags may
appear; existing flags keep their names and documented behavior; the gate and the JSON
record shapes are the contract. The details are in the
[1.0 stability contract](https://github.com/VirInvictus/bindery-cli/blob/HEAD/spec.md#the-10-stability-contract-2026-11-05).

## Contents

- [Quick start](#quick-start)
- [What it fixes](#what-it-fixes)
- [The safety contract](#the-safety-contract)
- [Install](#install)
- [Choosing a repair oracle](#choosing-a-repair-oracle)
- [Repairing a book](#repairing-a-book)
- [Sweeping a library](#sweeping-a-library)
- [Auditing](#auditing)
- [Observing a library](#observing-a-library)
- [Run slices](#run-slices)
- [The Calibre plugin](#the-calibre-plugin-bindery-repair)
- [Which flag for which epubcheck error](#which-flag-for-which-epubcheck-error)
- [Exit codes](#exit-codes)
- [Troubleshooting](#troubleshooting)
- [Fast sweeps](#fast-sweeps)
- [Development](#development)
- [Related projects](#related-projects)
- [License](#license)
- [Support](#support)
