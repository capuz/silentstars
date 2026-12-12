---
repo: "robert-sjoblom/pg-migration-lint"
name: "pg-migration-lint"
description: "Lint PostgreSQL migrations for bad migration patterns, bad types, and other gotchas that may or may not be known to your developers."
readmeQualityOk: true
url: "https://github.com/robert-sjoblom/pg-migration-lint"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 5
forks: 2
openIssues: 117
closedIssues: 47
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-10T18:33:33Z"
lastCommitAt: "2026-12-12T18:43:31Z"
lastReleaseAt: "2026-02-12T17:26:15Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 79
undervaluedScore: 65
maintainers: ["robert-sjoblom", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/50a9c3c0108511ed17483af47433e949eb1631d4a0a91b9aec34b9cc5d0969c8/robert-sjoblom/pg-migration-lint"
---

# pg-migration-lint

Static analyzer for PostgreSQL migration files.

## What it does

pg-migration-lint replays your full migration history to build an internal table catalog, then lints only new or changed migration files against 55 safety and correctness rules. It catches dangerous operations -- missing `CONCURRENTLY`, table rewrites, missing indexes on foreign keys, unsafe constraint additions, silent constraint removal, risky renames, type anti-patterns -- before they reach production. It is a static analyzer: it replays your migrations against its own catalog and never applies them to a database, so it can report problems that do not occur (false positives) and miss ones that do (false negatives).

Output formats are SARIF (for GitHub Code Scanning inline PR annotations) and human-readable text.

## Comparison with Squawk and Eugene

Three active static analyzers exist for PostgreSQL migrations. This is how their linting coverage differs:
