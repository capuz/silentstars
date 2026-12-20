---
repo: "bootjp/elastickv"
name: "elastickv"
description: "Elastickv: An experimental project aimed at developing a distributed key-value store for cloud environments, similar to DynamoDB. Plans to feature Raft-based replication, dynamic node scaling, and automatic hot spot re-allocation."
readmeQualityOk: true
url: "https://github.com/bootjp/elastickv"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["database", "distribute-database", "distributed-systems", "dynamodb", "key-value-store", "memorydb", "redis", "sqs", "hlc", "s3"]
stars: 7
forks: 2
openIssues: 13
closedIssues: 34
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-11-27T12:50:54Z"
lastCommitAt: "2026-12-20T13:55:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 94
undervaluedScore: 76
maintainers: ["bootjp", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/46dbd8f4c58ba2005a4041fa824390589a52de89e33b7b4344108f721e6e422f/bootjp/elastickv"
fundingLinks: ["GITHUB:https://github.com/bootjp"]
---

# Elastickv

## Overview

Elastickv is a self-hosted distributed store for applications built around Redis and AWS-style storage APIs.
It provides Redis-compatible key-value operations, DynamoDB-style tables, S3-style objects, and SQS-style queues on infrastructure you operate, backed by a shared Raft-replicated storage engine.

## What you can use it for

- **Run applications on-premises:** provide the Redis and AWS-style storage APIs your application uses from a cluster in your own data center, with data stored on machines you control.
- **Keep application storage at the edge:** serve tables, objects, queues, and key-value data on-site, alongside the application that uses them, where connectivity to AWS may be limited.
- **Operate inside an air-gapped network:** provide supported storage APIs within an isolated environment where applications cannot reach AWS service endpoints.
