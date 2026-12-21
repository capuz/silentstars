---
repo: "Azure/bicep-types-az"
name: "bicep-types-az"
description: "Bicep type definitions for ARM resources"
readmeQualityOk: true
url: "https://github.com/Azure/bicep-types-az"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [80]
stars: 111
forks: 46
openIssues: 530
closedIssues: 289
watchers: 15
contributors: 34
recentReleases: 0
createdAt: "2020-09-29T16:31:20Z"
lastCommitAt: "2026-12-21T19:33:26Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 85
undervaluedScore: 42
maintainers: ["dependabot[bot]", "anthony-c-martin", "jmorerice"]
openGraphImageUrl: "https://opengraph.githubassets.com/db8f3cd59f519dab2372608ec7a25a425bf2b2a941428fa1fc667215bff9b32a/Azure/bicep-types-az"
---

[](https://codecov.io/gh/Azure/bicep-types-az) [](https://dev.azure.com/msazure/One/_build/latest?definitionId=179851&repoName=BicepMirror-Types-Az&branchName=main)

# bicep-types-az
Bicep type definitions for ARM resources

## Browsing available types
See [/generated/index.md](https://github.com/Azure/bicep-types-az/blob/HEAD/generated/index.md) for a searchable list of all the available types. You can view individual type definitions by clicking on api versions.

## Re-generating types from swagger
1. Under [GitHub Actions](https://github.com/azure/bicep-types-az/actions), run the "Update Types" workflow on the main branch. Usually you'll want to leave the git ref input as "master" for this workflow.
1. After ~2hrs, this action will generate a PR in this repo from a branch named `autogenerate`.
1. To workaround [this issue](https://github.com/peter-evans/create-pull-request/issues/48), close the PR and open it to trigger Merge Validation to run.
1. Merge the PR. Type differences can be reviewed by looking at the Markdown files in [/generated](https://github.com/Azure/bicep-types-az/blob/HEAD/generated).
