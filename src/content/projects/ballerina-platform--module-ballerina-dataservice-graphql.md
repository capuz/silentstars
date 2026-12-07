---
repo: "ballerina-platform/module-ballerina-dataservice.graphql"
name: "module-ballerina-dataservice.graphql"
description: "Ballerina Data Service GraphQL module: the runtime for GraphQL data services generated from bal persist models"
readmeQualityOk: true
url: "https://github.com/ballerina-platform/module-ballerina-dataservice.graphql"
language: "Ballerina"
languages: ["Ballerina"]
languagePcts: [100]
topics: ["ballerina", "crud", "dataservice", "graphql", "integration", "persist", "wso2"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 39
recentReleases: 1
createdAt: "2026-10-26T08:00:06Z"
lastCommitAt: "2026-12-07T12:34:35Z"
lastReleaseAt: "2026-11-27T06:57:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 44
maintainers: ["niveathika", "git-repo-creation-app", "ballerina-cicd-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c86f4a2b8b2159c92ad4d83701c01d70e6963cee5fa3930ab2aa780329e91bc/ballerina-platform/module-ballerina-dataservice.graphql"
---

# Ballerina Data Service GraphQL Library

## Overview

A data service exposes the tables of a database as a GraphQL API, with no hand-written service code. `bal persist` generates it from a persist model, and the `ballerina/dataservice.graphql` package is its GraphQL runtime. Generated GraphQL services call it to build their queries, map errors and check auth, so fixes reach them without regeneration.

### Key Features

- Filter and sort input types shared by every generated service, and the queries of lists and relations built from them
- GraphQL errors that carry the data service error category in `extensions.code`
- An authenticator that checks Basic, JWT and OAuth2 credentials before a document is parsed, and the scope checks of each root field and relation
- The runtime settings: port, listener, CORS, query depth and complexity limits, auth and page sizes
