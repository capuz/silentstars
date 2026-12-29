---
repo: "juspay/hyperswitch-reconciliation"
name: "hyperswitch-reconciliation"
description: "Open source, modular reconciliation engine for payments | Built in Rust, self-hostable | Ingests settlement files from PSPs, acquirers and banks via webhook, SFTP or upload | No-code matching rules for one-to-one, one-to-many and many-to-many reconciliation | Double-entry ledger with versioned, fully auditable transactions"
readmeQualityOk: true
url: "https://github.com/juspay/hyperswitch-reconciliation"
homepage: "https://hyperswitch.io/reconciliation"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["payment", "payments", "reconciliation", "reconciliation-framework", "rust"]
stars: 17
forks: 5
openIssues: 2
closedIssues: 4
watchers: 1
contributors: 16
recentReleases: 0
createdAt: "2026-09-15T13:26:49Z"
lastCommitAt: "2026-12-29T09:19:04Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 48
maintainers: ["susrithasabbini", "hyperswitch-bot[bot]", "AmanKr-3170"]
openGraphImageUrl: "https://opengraph.githubassets.com/2282108cf66a50e9a86633db1bbceecd4381e0ebfd2e167294932616937478de/juspay/hyperswitch-reconciliation"
discussionCount: 0
---

# Hyperswitch Recon

Hyperswitch Recon is a Rust workspace that powers reconciliation workflows for merchants and business profiles. It includes APIs for ingestion, transformation, ledger entries, reconciliation rules/engine, and exception handling, along with migrations, test tooling, and CI automation.

## What is in this repository

- Multi-crate Rust workspace (`crates/*`) with `recon` as the main API service.
- PostgreSQL schema and migrations under `migrations/`.
- Environment-specific config files under `config/`.
- Local orchestration via `docker-compose.yml`.
- GitHub Actions workflows for quality checks and tests under `.github/workflows/`.
- Domain and architecture notes for contributors under `ai-docs/`.

## Core API domains

The service exposes endpoints across these areas:
