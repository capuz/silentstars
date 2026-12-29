---
repo: "AnimaLogica/ex_datalog"
name: "ex_datalog"
description: "A pure Elixir Datalog engine with semi-naive fixpoint evaluation, stratified negation, provenance tracking, and telemetry."
readmeQualityOk: true
url: "https://github.com/AnimaLogica/ex_datalog"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [100]
topics: ["data-science", "database", "infrence", "knowledge", "machine-learning", "elixir"]
stars: 30
forks: 2
openIssues: 0
closedIssues: 207
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-04-17T13:40:59Z"
lastCommitAt: "2026-12-29T17:40:08Z"
lastReleaseAt: "2026-12-29T17:42:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 36
maintainers: ["thanos", "PHJ2000"]
openGraphImageUrl: "https://opengraph.githubassets.com/19e5b6eb242cda3996142dabcfedf25aa340496a742705c71619432ec4a88c05/AnimaLogica/ex_datalog"
---

# ExDatalog

A production-grade Datalog engine for Elixir.

ExDatalog implements bottom-up Datalog evaluation using semi-naive fixpoint
computation. Programs are built with a declarative builder API, validated,
compiled to an engine-neutral IR, and evaluated by a pluggable backend.

**New to Datalog?** Read the [What is Datalog?](https://github.com/AnimaLogica/ex_datalog/blob/HEAD/docs/what-is-datalog.md) guide
for a comprehensive introduction covering history, concepts, industry use cases,
and how Datalog can serve as a knowledge layer for LLMs.

### Why Datalog Matters

Datalog remains one of the most elegant ways to express:

- recursive queries;
- graph traversal;
- rule-based systems;
- derived knowledge;
- dependency analysis;
- provenance tracking;
- temporal reasoning;
- incremental computation.

It continues to influence modern databases, compilers, static analysis tools, knowledge graphs, authorization systems, and AI reasoning engines.
