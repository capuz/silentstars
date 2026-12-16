---
repo: "getsentry/devservices"
name: "devservices"
description: "A standalone cli tool to manage dependencies for services"
readmeQualityOk: true
url: "https://github.com/getsentry/devservices"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["tag-production", "developer-tools", "docker-compose", "services"]
stars: 12
forks: 2
openIssues: 3
closedIssues: 55
watchers: 23
contributors: 127
recentReleases: 0
createdAt: "2024-08-28T17:11:16Z"
lastCommitAt: "2026-12-16T16:47:34Z"
lastReleaseAt: "2024-11-22T18:51:05Z"
status: "thriving"
tags: ["community_watch", "funded"]
healthScore: 91
undervaluedScore: 59
maintainers: ["sentry-junior[bot]", "dependabot[bot]", "oioki"]
openGraphImageUrl: "https://opengraph.githubassets.com/d43ed4ec0b91344e9d03f2748280b0a5711e0933862503e4c8d507a9adf260a4/getsentry/devservices"
fundingLinks: ["CUSTOM:https://sentry.io/pricing/", "CUSTOM:https://sentry.io/"]
---

# devservices

`devservices` is a CLI that brings a service's development dependencies up and down. It reads them from the `devservices/config.yml` file in your repository.

## Requirements

- Docker must be running. If it is not, `devservices` starts colima:
  - When `colima`, `limactl`, and `docker` are on `PATH`, such as the ones getsentry/setup installs, and `colima` is not devenv's, `devservices` starts colima itself.
  - Otherwise, when devenv is installed, `devservices` runs `devenv colima start`. devenv starts colima with its own flags.
