---
repo: "bruno-gelb/terraform-provider-turso"
name: "terraform-provider-turso"
description: "Terraform and OpenTofu provider for Turso Cloud: databases, their settings, and database tokens that never land in the state"
readmeQualityOk: true
url: "https://github.com/bruno-gelb/terraform-provider-turso"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 12
forks: 0
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-10T03:26:23Z"
lastCommitAt: "2026-12-16T01:04:14Z"
lastReleaseAt: "2026-12-10T06:22:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 24
maintainers: ["bruno-gelb", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ff8bcf481b508831df771e081c2c9463fc43c580cf717b7a9a0176d7ebb6e1ed/bruno-gelb/terraform-provider-turso"
---

# Terraform provider for Turso

A Terraform and OpenTofu provider for [Turso Cloud](https://turso.tech), the hosted SQLite (libSQL) database. It
talks to Turso's [Platform API](https://docs.turso.tech/api-reference) and manages:

| | |
|---|---|
| `turso_database` | create, import and delete databases |
| `turso_database_configuration` | delete protection, blocked reads and writes, size limit |
| `ephemeral "turso_database_token"` | a database token that never lands in the state |
| `ephemeral "turso_group_token"` | the same for one token for every database in a group |
| `data "turso_database"`, `"turso_group"`, `"turso_locations"` | read what exists |

Documentation for each one: [docs/](https://github.com/bruno-gelb/terraform-provider-turso/blob/HEAD/docs/index.md), also on the
[Terraform Registry](https://registry.terraform.io/providers/bruno-gelb/turso/latest/docs) and the
[OpenTofu Registry](https://search.opentofu.org/provider/bruno-gelb/turso/latest).
