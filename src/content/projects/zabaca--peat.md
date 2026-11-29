---
repo: "Zabaca/peat"
name: "peat"
description: "Peat: a fork of Neon's open-source serverless Postgres, kept on the latest PostgreSQL (19), with a Kubernetes operator. Not affiliated with Neon or Databricks."
readmeQualityOk: true
url: "https://github.com/Zabaca/peat"
language: "Rust"
languages: ["Rust"]
languagePcts: [67]
stars: 106
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 162
recentReleases: 2
createdAt: "2026-11-18T07:39:37Z"
lastCommitAt: "2026-11-29T12:10:47Z"
lastReleaseAt: "2026-11-28T18:20:28Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 30
maintainers: ["uptownhr"]
openGraphImageUrl: "https://opengraph.githubassets.com/2128983b112968b69921e861c6f50762168f1b147517de5630b821dd6b97b359/Zabaca/peat"
---

# Peat

**Peat is a fork of [Neon](https://github.com/neondatabase/neon), the open-source serverless Postgres.** It keeps Neon's storage engine running on current Postgres releases (18 and 19) and adds a Kubernetes operator that installs and runs it for you.

## Why it exists

Neon's design is what makes it worth keeping. One storage layer holds the whole history of a database, so a branch, a restore to any moment and a database that costs nothing while asleep all come from the same place.

We first tried to get there with standard Postgres: CloudNativePG, with ZFS snapshots for branches and our own gateway for sleep and wake. It mostly worked, but every feature was a separate part to run, upgrade and watch. It was also slower: in our tests on the same machines, a branch took 16 seconds against under 3 on Neon, and a restore took 20 seconds or more against about 1. The other open-source options we looked at were the same shape, or didn't have all the features.

But Neon's open-source repository is no longer kept up in the open: it stopped taking new Postgres releases in 2025. Peat keeps it alive and current.
