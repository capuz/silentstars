---
repo: "rnabioco/fqxv"
name: "fqxv"
description: "Rust-based FASTQ archiving"
readmeQualityOk: true
url: "https://github.com/rnabioco/fqxv"
homepage: "https://rnabioco.github.io/fqxv/"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["fastq", "fastq-compression", "rust"]
stars: 6
forks: 0
openIssues: 5
closedIssues: 74
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-12T13:31:35Z"
lastCommitAt: "2026-12-29T12:00:10Z"
lastReleaseAt: "2026-08-05T13:50:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 57
maintainers: ["jayhesselberth", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff0429049b54ea515e16cfecc7a42f66d60b11198e00c5c5106a5e91d29b9f0c/rnabioco/fqxv"
---

# 🗜️ fqxv

A Rust toolkit for archiving FASTQ, built as a workspace of
one-crate-per-algorithm codecs plus a container format and CLI.
[Documentation](https://rnabioco.github.io/fqxv/).

**The on-disk format is stable at 1.0** — a number independent of the crate
version (currently 0.8.x); the format and the software are versioned separately.
Archives written today stay readable by later releases: a reader accepts its own
format major version and tolerates newer minors, additions it can safely ignore
(a skippable header record) it skips, and anything it cannot — a required feature
bit or a codec it does not know — it refuses with an "upgrade fqxv" error rather
than misreading. Compatibility fails loudly, never silently. [Usage](#usage) says which
archives older releases can read. Every archive is
**deterministic** (byte-identical regardless of thread count), checksummed, and
**verified lossless** on decode.
