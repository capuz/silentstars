---
repo: "evolutionstorm/krineon"
name: "krineon"
description: "Krineon: multi-agent, evidence-driven vulnerability-research harness"
readmeQualityOk: true
url: "https://github.com/evolutionstorm/krineon"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["codex", "joern", "multi-agent", "security-research", "static-analysis", "tree-sitter", "vulnerability-research"]
stars: 13
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-28T17:55:18Z"
lastCommitAt: "2026-12-05T12:28:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 34
maintainers: ["evolutionstorm"]
openGraphImageUrl: "https://opengraph.githubassets.com/d6d04820d3dfa7d7d73e65e9210afe0776484e140bd29ae94415b5a261b7292e/evolutionstorm/krineon"
---

# Krineon

Krineon coordinates authorized source and web application research. Source,
native, browser, and sandbox campaigns search for complete Critical
vulnerabilities, remote code execution (RCE), sandbox escapes, and zero-days.
Web-application campaigns additionally accept independently reproduced,
program-eligible High-severity security invariant violations.

## Division of labor

Krineon is a research coordinator, falsification system, and evidence gate; it
is not a standalone semantic vulnerability oracle. Its built-in extractors and
adapters produce bounded, provenance-linked signals and coverage gaps. A
frontier reasoning model still supplies most target-specific semantic analysis,
cross-component chain construction, and custom harness work, including Joern
queries, debugger or bpftrace probes, and C, JavaScript, or Python reproducers.
An empty extractor result never means that a target is safe.
