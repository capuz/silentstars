---
repo: "pzhenzhou/kivodb-rs"
name: "kivodb-rs"
description: "Embedded Rust analytical database for mutable event data with SQL, Dynamic columns, Vortex columnar checkpoints on S3, and local WAL."
readmeQualityOk: true
url: "https://github.com/pzhenzhou/kivodb-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
topics: ["datafusion", "dynamic-columns", "embedded-database", "vortex"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-09T07:37:57Z"
lastCommitAt: "2026-12-18T09:53:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 35
maintainers: ["pzhenzhou", "pangzhenzhou"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ee18a90120847798a21c6b11d8fb0f400eb50af8746b621e65c00d06acec7dd/pzhenzhou/kivodb-rs"
---

# KivoDB

KivoDB (*pronounced "KEE-voh D-B"*) is an embedded analytical database for mutable time-series and event data. It runs inside an application process and answers SQL queries over records that keep arriving and changing. Today, KivoDB uses local disk for the write-ahead log (WAL), primary-key directory, and read cache, and persists immutable columnar checkpoints to S3-compatible object storage. **An optional local-only checkpoint storage backend is planned for standalone edge and smart-device deployments.**

⚠️  **KivoDB is under active development.**

## Why KivoDB

KivoDB is an **in-process analytical store for live, mutable data**. Your application embeds it as a library, updates records by primary key, and runs SQL analytics on the same data without operating a separate database cluster.
