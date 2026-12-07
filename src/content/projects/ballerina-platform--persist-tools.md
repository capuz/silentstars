---
repo: "ballerina-platform/persist-tools"
name: "persist-tools"
description: "Ballerina persist tools"
readmeQualityOk: true
url: "https://github.com/ballerina-platform/persist-tools"
language: "Ballerina"
languages: ["Ballerina", "Java"]
languagePcts: [80, 20]
topics: ["ballerina", "hacktoberfest", "integration", "persistence", "wso2"]
stars: 108
forks: 33
openIssues: 0
closedIssues: 0
watchers: 54
contributors: 57
recentReleases: 0
createdAt: "2022-07-21T06:49:34Z"
lastCommitAt: "2026-12-07T12:32:14Z"
lastReleaseAt: "2024-11-19T10:14:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 41
maintainers: ["niveathika", "ballerina-cicd-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/eb9eb9beb8a446f412e7de037369e5fa698e2d0d8b4fd4ca546ed83aec158a06/ballerina-platform/persist-tools"
---

Ballerina Persist Tools
===================

## Overview

The bal persist feature allows you to store data in different data stores and retrieve them when needed. A data store can be a database or an in-memory cache. The bal persist feature currently supports in-memory tables, SQL databases, Google Sheets, and Redis as data stores. As you can use the same syntax to access data in all these data stores, you do not need to learn different syntaxes to access data in different data stores.

The bal persist CLI tool is used to initialize the project with the bal persist command and generate the required files.

There are two ways that you can use the bal persist feature.

1. Integrate the client code generation with the package build.
2. One-time generation of the client code against the data model.

The tool can also expose the tables of a database as a REST (HTTP) or GraphQL API, with no hand-written service: see [Expose a database as a REST or GraphQL API](#expose-a-database-as-a-rest-or-graphql-api).
