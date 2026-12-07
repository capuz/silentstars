---
repo: "ballerina-platform/module-ballerina-dataservice"
name: "module-ballerina-dataservice"
description: "Ballerina Data Service module for exposing database entities as REST and GraphQL APIs"
readmeQualityOk: true
url: "https://github.com/ballerina-platform/module-ballerina-dataservice"
language: "Ballerina"
languages: ["Ballerina", "Java"]
languagePcts: [59, 41]
topics: ["ballerina", "database", "dataservice", "integration", "rest"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 39
recentReleases: 1
createdAt: "2026-10-19T05:56:01Z"
lastCommitAt: "2026-12-07T12:33:42Z"
lastReleaseAt: "2026-11-20T08:26:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 44
maintainers: ["niveathika", "ballerina-cicd-bot", "git-repo-creation-app"]
openGraphImageUrl: "https://opengraph.githubassets.com/5a05fbc3aa39831b35d77c12459f675ccb8b10c00e65eebf39a767bd348c793f/ballerina-platform/module-ballerina-dataservice"
---

# Ballerina Data Service Library

## Overview

A data service exposes the tables of a database as a REST (HTTP) or GraphQL CRUD API, with no hand-written service code. `bal persist` generates it from a persist model, and the `ballerina/dataservice` package supports the generated services.

The package holds the `@dataservice:Expose` annotation, which selects the entities a data service exposes and the actions each allows, and the protocol-neutral runtime that generated services call.

### Key Features

- `@dataservice:Expose` selects the entities a data service exposes, the actions each allows and their scopes
- `@dataservice:ReadOnly`, `@dataservice:Immutable` and `@dataservice:Internal` control what the service does with a field
- A compiler plugin checks the annotations while the model is edited and when `bal persist` generates
- A protocol-neutral runtime for filters, sorting, paging, `fields`, relation reads, value conversions and the error body
