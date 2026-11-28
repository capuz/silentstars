---
repo: "puxti-labs/puxti"
name: "puxti"
description: "Propagate dbt schema changes as small, reviewable PRs, grounded in a knowledge graph of your lineage. BYOK."
readmeQualityOk: true
url: "https://github.com/puxti-labs/puxti"
homepage: "https://getpuxti.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cli", "data-engineering", "data-lineage", "dbt", "knowledge-graph", "llm", "python", "schema-migration", "analytics-engineering", "byok"]
stars: 5
forks: 9
openIssues: 13
closedIssues: 15
watchers: 0
contributors: 10
recentReleases: 3
createdAt: "2026-05-09T19:38:19Z"
lastCommitAt: "2026-11-28T12:12:37Z"
lastReleaseAt: "2026-10-03T19:03:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 89
undervaluedScore: 80
maintainers: ["sebastianvillarroel", "rajatbeladiya", "cursoragent"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1234130030/0aafcc89-b73f-448f-b7a2-5bce5e0fb3e9"
---

# Puxti

Puxti helps data teams propagate schema and semantic changes across dbt and the downstream stack as reviewable PRs. Each change also captures business meaning, so future changes get cheaper and safer.

```bash
pip install puxti
```

Python 3.12 or 3.13 required. No signup, no license key.

---

## How it works

Puxti sits in the critical path of making data changes. Every change goes through two layers:

- **Structural layer** — entities and lineage extracted from your dbt manifest and, optionally, Airflow DAGs, a Prisma schema and SQL view files
- **Semantic layer** — business definitions and conceptual dependencies between entities, captured when changes are made

Together, these layers let Puxti reason about what a change *means* across the stack, not just what it touches mechanically.
