---
repo: "fastly/hono-fastly-compute"
name: "hono-fastly-compute"
description: "Helper utilities for using Hono with Fastly Compute"
readmeQualityOk: true
url: "https://github.com/fastly/hono-fastly-compute"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["fastly-oss-tier2"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 152
recentReleases: 0
createdAt: "2025-10-06T06:38:11Z"
lastCommitAt: "2026-12-15T23:37:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 62
undervaluedScore: 40
maintainers: ["harmony7", "Pomax", "kpfleming"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b86ae1b48d02bdfab9298ef1110d6a3bee9207dbd99f4a01e2ef004d0e555ca/fastly/hono-fastly-compute"
---

# Hono Adapter for Fastly Compute

> NOTE: `@fastly/hono-fastly-compute` is provided as a Fastly Labs product. Visit the [Fastly Labs](https://www.fastlylabs.com/) site for terms of use.

This library provides an adapter for using the [Hono](https://hono.dev/) web framework with [Fastly Compute](https://www.fastly.com/products/edge-compute). It simplifies the process of creating Hono applications that run on Fastly's edge platform.

## Features

- **Seamless Integration**: Easily adapt your Hono application to Fastly Compute's event-driven architecture.
- **Type-Safe Bindings**: Automatically infer types for your Fastly resources (like KV Stores and Config Stores) using the `buildFire` function.
- **Simplified Setup**: The `buildFire` utility streamlines the process of setting up your application and its environment bindings.
- **Middleware Utility**: Includes a `logFastlyServiceVersion` middleware for easy debugging and version tracking.

## Installation

```bash
npm install @fastly/hono-fastly-compute
```
