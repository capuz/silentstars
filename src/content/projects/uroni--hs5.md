---
repo: "uroni/hs5"
name: "hs5"
description: "High-performance scale-up self-hosted s3-compatible object storage (hs5)"
readmeQualityOk: true
url: "https://github.com/uroni/hs5"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [53, 29]
topics: ["object-storage", "s3", "storage", "cplusplus"]
stars: 202
forks: 5
openIssues: 0
closedIssues: 4
watchers: 6
contributors: 1
recentReleases: 0
createdAt: "2023-02-19T20:02:58Z"
lastCommitAt: "2026-12-12T18:48:15Z"
lastReleaseAt: "2025-06-29T15:15:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 41
maintainers: ["uroni"]
openGraphImageUrl: "https://opengraph.githubassets.com/7fd39cbd61061ef4ee6c1ad05811b8ee5679c038544af4143f82908082a4ab6b/uroni/hs5"
discussionCount: 1
---

High-performance scale-up self-hosted simple storage service (HS5)

* High performance: Designed to run with high performance

* Scale-up: Runs only on a single node. To scale it, use it on a better machine. With machines with terabytes of RAM and hundreds of terabytes of storage available, this might be enough for many use cases.

* Self-hosted: You run it yourself, keeping ownership and responsibility for your data.

* Simple: Simple to set up and run. API-compatible with AWS S3 API.

* Storage Service: An object storage service like AWS S3.

Freely available under the [LGPLv3+](https://github.com/uroni/hs5#LGPL-3.0-1-ov-file) license.

HS5 has a web interface to manage buckets and configure users.

Homepage at [https://www.hs5.eu](https://www.hs5.eu). See [hs5.eu/changelog](https://hs5.eu/changelog/) for release notes.

Table of Contents
=================

 * [When to use HS5?](#when-to-use-hs5)
 * [How to use HS5?](#how-to-use-hs5)
 * [How the storage works](#how-the-storage-works)
 * [Omissions/state](#omissions)
 * [Durability guarantees](#durability-guarantees)
 * [Manual commit mode](#manual-commit-mode)
 * [Performance](#performance)
 * [DuckDB](#duckdb-ui)
