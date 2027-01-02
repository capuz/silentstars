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
openIssues: 7
closedIssues: 693
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-03-09T22:47:19Z"
lastCommitAt: "2027-01-02T10:01:22Z"
lastReleaseAt: "2026-12-23T10:55:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 77
maintainers: ["cornzyblack", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1177307436/19cf67a5-b69a-4f4d-b206-449d738e7426"
postedAt: "2026-12-25T11:09:37.963Z"
---

# Databricks Bundle Inspector

Find Databricks bundle problems before you deploy, including ones `databricks bundle validate` misses.

*`validate` passes this file. The deploy then fails.*

A free, independent extension for VS Code, Cursor and Windsurf, not affiliated with Databricks, and a [command for CI](#in-a-terminal-or-ci). It checks your Declarative Automation Bundle (formerly Databricks Asset Bundle) when you open it, and again each time you save. These checks need no login.

**Install:** [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=UncoverTheStack.databricks-bundle-inspector) · [Open VSX](https://open-vsx.org/extension/UncoverTheStack/databricks-bundle-inspector) for Cursor and Windsurf

**See it first:** [1-minute video](https://github.com/user-attachments/assets/1b79c3ab-05d5-419d-b700-f2c7c73320ae) · [example bundles to try it on](https://github.com/uncoverthestack/bundle-inspector-playground), also in your browser

## What you can do with it

### Fix a mistake everywhere it appears

Problems are listed in the Problems panel, and those with a known fix say it on the next line. Some, like this one, have a **Quick Fix** in the light bulb.
