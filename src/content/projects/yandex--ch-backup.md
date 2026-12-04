---
repo: "yandex/ch-backup"
name: "ch-backup"
description: "Backup tool for ClickHouse DBMS"
readmeQualityOk: true
url: "https://github.com/yandex/ch-backup"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["clickhouse"]
stars: 51
forks: 16
openIssues: 1
closedIssues: 6
watchers: 7
contributors: 30
recentReleases: 0
createdAt: "2023-06-22T09:55:49Z"
lastCommitAt: "2026-12-04T19:54:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 54
maintainers: ["roaldm153", "otselnik", "aalexfvk"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcc3546cc08095920fb770a49e94de8866f6abac9f1bc5d8d05124ed47b3099d/yandex/ch-backup"
---

# ch-backup

Backup tool for ClickHouse DBMS.

It allows to perform backups to S3 compatible storage and restore from backup
 data in the case of original data corruption.

Backup is performed for tables of MergeTree engine family only as these are
 the only tables that support consistent data snapshots without server shutdown.

The tool also supports deduplication at part-level granularity. It's set up
 through configuration file and enabled by default. You could also
 set a start time to exclude earlier backups from deduplication.
