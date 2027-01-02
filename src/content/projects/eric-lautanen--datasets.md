---
repo: "Eric-Lautanen/datasets"
name: "datasets"
description: "Zero-dependency Rust dataset pipeline and tiny language models: English base + Rust domain (std first, gated platform FFI for UI/concepts, LLM systems), append-gated corpus, DeltaNet trainer"
readmeQualityOk: true
url: "https://github.com/Eric-Lautanen/datasets"
language: "Mask"
languages: ["Mask"]
languagePcts: [98]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T01:28:33Z"
lastCommitAt: "2027-01-02T10:45:18Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 44
maintainers: ["Eric-Lautanen"]
openGraphImageUrl: "https://opengraph.githubassets.com/bea32a70fa4cf4b2971020a59f100d14e8b8bf22eb6de49b86901f382c0776cf/Eric-Lautanen/datasets"
---

# Project Maya

Project Maya builds and trains small language models from scratch in
zero-dependency Rust.  The
pipeline, the model crate and most corpus examples use the Rust standard
library; where an example needs a real window or system service it uses
direct platform FFI into the operating system's own libraries, gated by
cfg, SAFETY comments, tests and clippy. No crates, no `[dependencies]`,
no Python. An English, language-agnostic programming base corpus and a Rust corpus
(std first, plus the UI, concept and LLM-systems categories) are deduped
at append time and validated through one door, training a coding-guru
model toward sub-0.5 validation loss. Currently this builds toward Rust,
with future versions adding other programming languages on top of the
same English base.
