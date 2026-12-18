---
repo: "Dusyachkin/cnpg-mint"
name: "cnpg-mint"
description: "Kubernetes operator for automated CloudNativePG (CNPG) backup verification & DR drills — pg_amcheck, SQL assertions, RTO/RPO metrics"
readmeQualityOk: true
url: "https://github.com/Dusyachkin/cnpg-mint"
homepage: "https://github.com/Dusyachkin/cnpg-mint"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["backup-verification", "cloudnative-pg", "cncf", "cnpg", "disaster-recovery", "golang", "helm", "kubebuilder", "kubernetes", "kubernetes-operator"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-12T05:53:37Z"
lastCommitAt: "2026-12-18T05:41:26Z"
lastReleaseAt: "2026-12-17T10:18:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 55
maintainers: ["Dusyachkin", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1493557078/f536b32f-1b13-4d3c-8b1c-f3b6609f0b15"
discussionCount: 1
---

Automated disaster recovery verification for <a href="https://cloudnative-pg.io/">CloudNativePG</a> on Kubernetes.

---

> **Note**
>
> **Status: Alpha (`v1alpha1`)** — `cnpg-mint` is under active development. CRD schemas (`cnpg-mint.io/v1alpha1`) and Helm values may evolve before `v1beta1`. Always run it in a dedicated quarantine namespace with **read-only** backup credentials.

**cnpg-mint** is a Kubernetes operator that continuously restores your PostgreSQL backups into an isolated quarantine namespace, runs structural corruption checks (`pg_amcheck`) and read-only SQL assertions, measures real **RTO** and **RPO**, exports Prometheus metrics, and cleans up every ephemeral resource automatically.

## Why cnpg-mint?

Taking continuous backups does not prove you can recover from them. Silent WAL archive gaps, expired credentials, corrupted B-tree indexes, or broken plugin configs often surface only during an actual outage.

Instead of brittle ad-hoc cron scripts, **cnpg-mint** turns DR drills into a declarative, isolated Kubernetes loop:
