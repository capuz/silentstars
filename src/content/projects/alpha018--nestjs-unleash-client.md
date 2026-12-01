---
repo: "Alpha018/nestjs-unleash-client"
name: "nestjs-unleash-client"
description: "A Client library to use the Unleash platform in your NestJS Apps to manage the feature flags."
readmeQualityOk: true
url: "https://github.com/Alpha018/nestjs-unleash-client"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["feature-flags", "lib", "nestjs", "unleash"]
stars: 34
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-10-06T03:36:49Z"
lastCommitAt: "2026-12-01T21:45:41Z"
lastReleaseAt: "2025-11-28T18:57:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 71
undervaluedScore: 34
maintainers: ["Alpha018"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ab68a3ddabdee2c4529db7084da526eee3e7275ed6df252f93fc1d1c2f8037c/Alpha018/nestjs-unleash-client"
---

# NestJS Unleash Client

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
  - [Import the Module](#import-the-module)
  - [Parameter Options](#parameter-options)
  - [Protecting a Route with a Feature Toggle](#protecting-a-route-with-a-feature-toggle)
  - [Injecting the Unleash Client](#injecting-the-unleash-client)
- [Resources](#resources)
- [Stay in touch](#stay-in-touch)
- [License](#license)

> **⚠️ Important:** Starting from this version, the minimum required Node.js version is **20**.

## Installation
```bash
$ npm i @alpha018/nestjs-unleash-client
```

## Usage

### Import The Module
To use the Unleash client in your application, import the module into your main module. The module registers a global guard that will automatically protect routes decorated with `@UnleashToggle`.
