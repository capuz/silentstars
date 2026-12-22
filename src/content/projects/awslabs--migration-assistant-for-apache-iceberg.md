---
repo: "awslabs/migration-assistant-for-apache-iceberg"
name: "migration-assistant-for-apache-iceberg"
description: "A Migration Assistant for converting existing data lake tables into Apache Iceberg lakehouse"
readmeQualityOk: true
url: "https://github.com/awslabs/migration-assistant-for-apache-iceberg"
homepage: "https://awslabs.github.io/migration-assistant-for-apache-iceberg/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 22]
topics: ["aws", "aws-analytics", "iceberg", "s3tables"]
stars: 5
forks: 0
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-09-15T19:12:46Z"
lastCommitAt: "2026-12-22T20:11:34Z"
lastReleaseAt: "2026-11-22T21:17:53Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 72
undervaluedScore: 47
maintainers: ["arunnels91", "dependabot[bot]", "AneeshChandraPN"]
openGraphImageUrl: "https://opengraph.githubassets.com/24214028e745af8262056409e742a13fdcb0ac8e36c94fd2eeb3462ec5bfc64f/awslabs/migration-assistant-for-apache-iceberg"
---

# Migration Assistant for Apache Iceberg

The Migration Assistant converts existing data lake tables into Amazon S3 Tables — primarily
through **Managed Migration**, which runs the Amazon S3 Tables Migration API to
move Parquet tables into S3 Tables for you. It also converts Parquet, Hudi, and
other formats to [Apache Iceberg](https://iceberg.apache.org/) on Amazon S3
general-purpose storage if you want to build a self-managed Iceberg lakehouse instead.

With the Migration Assistant you can plan, analyze, execute, and monitor conversions from a single web portal — backed by an AI agent that recommends a migration strategy per table and a standalone conversion engine that carries it out on AWS.

> **This is an open-source example solution, not a managed product.** It's meant
> as a reference implementation you can deploy and adapt to your
> own data, formats, and operational requirements.
