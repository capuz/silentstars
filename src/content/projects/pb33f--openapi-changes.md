---
repo: "pb33f/openapi-changes"
name: "openapi-changes"
description: "The world's most powerful OpenAPI breaking changes detector. Discover what changed between two OpenAPI specs, or a single spec over time. Supports OpenAPI 3.2, 3.1 and 3.0"
readmeQualityOk: true
url: "https://github.com/pb33f/openapi-changes"
homepage: "https://pb33f.io/openapi-changes/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [82]
topics: ["diff", "openapi", "openapi3", "swagger", "oas3", "openapi-generator", "openapi-repo", "openapi-spec", "openapi-specification", "change-detection"]
stars: 366
forks: 29
openIssues: 12
closedIssues: 139
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2022-11-28T16:53:14Z"
lastCommitAt: "2026-12-16T16:19:36Z"
lastReleaseAt: "2023-02-01T13:34:51Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 36
maintainers: ["daveshanley"]
openGraphImageUrl: "https://opengraph.githubassets.com/be2dc2da196031d2fea6b77bd0e0737e1f639884c90f9f3f63e069264f84c1fb/pb33f/openapi-changes"
---

# OpenAPI Changes

## The world's **_most powerful and complete_** OpenAPI diff tool.

`openapi-changes` lets you inspect what changed in an OpenAPI, AsyncAPI 3.x, or JSON Schema Draft 2020-12 document between two files,
between git revisions of the same file, across local git history, or directly from a GitHub-hosted file URL.

It can render the same semantic change model as:

- an interactive terminal UI
- a terminal summary
- a machine-readable JSON report
- a markdown report
- a self-contained offline HTML report

It works well for local exploration, CI/CD checks, release notes, and API review workflows.

---

## Compare JSON Schemas

Supply a pair of schemas to any of the five commands. A Draft 2020-12 `$schema` declaration selects the schema engine.
Pass `--schema` for an unmarked object or boolean.

```sh
openapi-changes summary sample-specs/json-schema/before/customer.json sample-specs/json-schema/after/customer.json
openapi-changes report --schema HEAD~1:schemas/customer.yaml HEAD:schemas/customer.yaml
```
