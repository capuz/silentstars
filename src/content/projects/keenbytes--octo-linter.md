---
repo: "keenbytes/octo-linter"
name: "octo-linter"
description: "A tool that validates GitHub Actions workflow and action YAML files. It checks for syntax errors, such as invalid inputs and outputs, and lints for missing descriptions, invalid rules, and other best practice violations, ensuring your workflows are error-free and adhere to GitHub Actions standards."
readmeQualityOk: true
url: "https://github.com/keenbytes/octo-linter"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["github-actions", "linting", "linting-action", "linting-workflow", "naming-convention", "validation"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-04-03T20:55:19Z"
lastCommitAt: "2026-12-17T11:26:22Z"
lastReleaseAt: "2026-04-01T22:41:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 57
maintainers: ["keenbytes"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb7a87f9e73a318402c8ab9a5727a051e19847febf2f622b77c7d2dbc3ba2bc7/keenbytes/octo-linter"
---

# octo-linter

A tool that validates GitHub Actions workflow and action YAML files. It checks for syntax errors, such as
invalid inputs and outputs, and lints for missing descriptions, invalid rules, and other best practice
violations, ensuring your workflows are error-free and adhere to GitHub Actions standards.

This application is a refactored and enhanced software that I
have created few years ago.  In the new version, rules can be configured, checks are executed in parallel,
and log level command line argument has been introduced.  Also, each rule's source code is now extracted
to a separate file for better maintenance.

## Documentation

Complete documentation can be found in the `docs` directory.

### Getting Started
- [Configuration](https://github.com/keenbytes/octo-linter/blob/HEAD/docs/configuration.md)
- [Building](https://github.com/keenbytes/octo-linter/blob/HEAD/docs/building.md)
- [Running locally](https://github.com/keenbytes/octo-linter/blob/HEAD/docs/running-locally.md)
- [GitHub Actions Workflow](https://github.com/keenbytes/octo-linter/blob/HEAD/docs/github-actions-workflow.md)
- [Demo](https://github.com/keenbytes/octo-linter/blob/HEAD/docs/demo.md)
