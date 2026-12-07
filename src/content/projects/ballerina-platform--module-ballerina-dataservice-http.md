---
repo: "ballerina-platform/module-ballerina-dataservice.http"
name: "module-ballerina-dataservice.http"
description: "Ballerina Data Service HTTP module: the runtime for HTTP data services generated from bal persist models"
readmeQualityOk: true
url: "https://github.com/ballerina-platform/module-ballerina-dataservice.http"
language: "Ballerina"
languages: ["Ballerina"]
languagePcts: [100]
topics: ["ballerina", "crud", "dataservice", "http", "integration", "persist", "rest"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 39
recentReleases: 1
createdAt: "2026-10-23T08:16:20Z"
lastCommitAt: "2026-12-07T12:34:04Z"
lastReleaseAt: "2026-11-20T09:07:17Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 41
maintainers: ["niveathika", "git-repo-creation-app", "ballerina-cicd-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3e9afba76f86c0975d4e48a5c7c98613834a9d9f44c151720139fdea3bbbe79/ballerina-platform/module-ballerina-dataservice.http"
---

# Ballerina Data Service HTTP Library

## Overview

A data service exposes the tables of a database as a REST (HTTP) CRUD API, with no hand-written service code. `bal persist` generates it from a persist model, and the `ballerina/dataservice.http` package is its HTTP runtime. Generated HTTP services call it to build error responses and `Location` headers, so fixes reach them without regeneration.

### Key Features

- Status code records for each response of a data service, with the `DataserviceError` body
- Mapping of persist and query errors to `400`, `404`, `409` and `500` responses
- An authenticator that checks Basic, JWT and OAuth2 credentials and each operation's scopes before dispatch
- `Location` headers for created records, and the runtime settings: port, listener, CORS, auth and page sizes
