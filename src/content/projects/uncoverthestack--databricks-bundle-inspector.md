---
repo: "uncoverthestack/databricks-bundle-inspector"
name: "databricks-bundle-inspector"
description: "A local databricks asset bundle inspector to help you inspect your DABs before deployment"
readmeQualityOk: true
url: "https://github.com/uncoverthestack/databricks-bundle-inspector"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["azure-databricks", "databricks", "databricks-asset-bundles", "declarative-automation-bundles"]
stars: 9
forks: 3
openIssues: 5
closedIssues: 565
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-03-09T22:47:19Z"
lastCommitAt: "2026-12-25T21:42:00Z"
lastReleaseAt: "2026-10-13T21:54:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 76
maintainers: ["cornzyblack"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1177307436/19cf67a5-b69a-4f4d-b206-449d738e7426"
postedAt: "2026-12-25T11:09:37.963Z"
---

# Databricks Bundle Inspector

Find Databricks bundle problems before you deploy, including ones `databricks bundle validate` misses. See them in your code, at the exact line, and explore how your jobs and tasks connect.

It checks your Declarative Automation Bundle (formerly Databricks Asset Bundle) for missing files, broken task dependencies, notebook parameters a task doesn't pass, and more. Findings go to the Problems panel. The graph shows each job's tasks and how they depend on each other. Select a pipeline on the bundle overview to see what runs it and its sources; one with SQL sources also has a data flow of its tables.

Available on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=UncoverTheStack.databricks-bundle-inspector) and on [Open VSX](https://open-vsx.org/extension/UncoverTheStack/databricks-bundle-inspector) for Cursor and Windsurf.

[Watch the 1-minute video](https://github.com/user-attachments/assets/1b79c3ab-05d5-419d-b700-f2c7c73320ae): problems that pass `validate`, how to fix them, and what your branch changes.

## What it catches

Problems that pass `databricks bundle validate` and only fail when you deploy or run the job:
