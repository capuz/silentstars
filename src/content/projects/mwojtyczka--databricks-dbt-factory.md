---
repo: "mwojtyczka/databricks-dbt-factory"
name: "databricks-dbt-factory"
description: "A lightweight Python library and CLI for generating Databricks Lakeflow Jobs (Workflows) directly from your dbt project, with each dbt model, test, seed, and snapshot represented as an individual task."
readmeQualityOk: true
url: "https://github.com/mwojtyczka/databricks-dbt-factory"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["data-engineering", "data-pipelines", "databricks", "databricks-asset-bundles", "databricks-workflows", "dbt", "dbt-core", "elt", "python", "workflow-orchestration"]
stars: 36
forks: 10
openIssues: 2
closedIssues: 15
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2024-12-05T12:11:28Z"
lastCommitAt: "2026-12-24T12:35:04Z"
lastReleaseAt: "2026-08-13T17:59:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 59
maintainers: ["mwojtyczka", "MaximHammer", "park-peter"]
openGraphImageUrl: "https://opengraph.githubassets.com/754d528cf0e6f2d543e5429c97bd977fc08a289a259167223629e2b91f9cd2b2/mwojtyczka/databricks-dbt-factory"
---

Databricks dbt factory
===

Databricks dbt-factory is a lightweight library and CLI that turns a dbt project into a granular Databricks Lakeflow Job — one task per dbt object (models, tests, seeds, and snapshots) instead of a single opaque dbt task.

It reads your dbt manifest and generates a new job specification — a Declarative Automation Bundle (DAB) or plain job YAML — or updates an existing one in place.

This library powers also the
[dbt-factory Declarative Automation Bundle template](https://github.com/databricks/bundle-examples/tree/main/contrib/templates/dbt-factory). Besides using the library or CLI directly (described below), you can scaffold a ready-made project with `databricks bundle init https://github.com/databricks/bundle-examples --template-dir contrib/templates/dbt-factory`; the job is then generated from your dbt manifest at deploy time. The DAB template ships this library's code unchanged.

-----

**Table of Contents**
