---
repo: "limosa-io/laravel-scim-server"
name: "laravel-scim-server"
description: "SCIM 2.0 Server implementation for Laravel"
readmeQualityOk: true
url: "https://github.com/limosa-io/laravel-scim-server"
language: "PHP"
languages: ["PHP"]
languagePcts: [96]
topics: ["scim", "scim2", "laravel", "identity-management", "rest-api"]
stars: 96
forks: 47
openIssues: 3
closedIssues: 59
watchers: 9
contributors: 11
recentReleases: 0
createdAt: "2017-12-30T12:54:28Z"
lastCommitAt: "2026-12-14T19:51:53Z"
lastReleaseAt: "2025-10-09T20:16:45Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 76
undervaluedScore: 36
maintainers: ["arietimmerman", "kbrodej", "juanf"]
openGraphImageUrl: "https://opengraph.githubassets.com/07ee984625aaaa2fe6fc210540cbe69db980546355eb633d994ae065bdc48e83/limosa-io/laravel-scim-server"
---

# SCIM 2.0 Server implementation for Laravel

Add SCIM 2.0 Server capabilities to your Laravel application with ease. This package requires minimal configuration to get started with the core SCIM flows and is powering [The SCIM Playground](https://scim.dev), one of the most widely tested SCIM servers available.

## Why Laravel SCIM Server?
- Battle-tested with real-world providers through the SCIM Playground
- Familiar Laravel tooling and middleware integration
- Fully extensible configuration for resources, attributes, and filtering
- Ships with dockerized demo and an expressive test suite

## Table of contents
- [Quick start](#quick-start)
- [Installation](#installation)
- [SCIM routes](#scim-routes)
- [Configuration](#configuration)
- [Security & app integration](#security--app-integration)
- [Test server](#test-server)
- [Contributing & support](#contributing--support)

## Quick start
Spin up a SCIM test server in seconds:

```bash
docker run -d -p 8000:8000 --name laravel-scim-server ghcr.io/limosa-io/laravel-scim-server:latest
```

Visit `http://localhost:8000/scim/v2/Users` (or `/Groups`, `/Schemas`, `/ResourceTypes`, etc.) to exercise the API.
