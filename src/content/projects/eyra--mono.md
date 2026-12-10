---
repo: "eyra/mono"
name: "mono"
description: "Next platform mono repo"
readmeQualityOk: true
url: "https://github.com/eyra/mono"
homepage: "https://next.eyra.co"
language: "Elixir"
languages: ["Elixir"]
languagePcts: [96]
topics: ["research-tools", "next-platform", "elixir", "software-as-a-service"]
stars: 11
forks: 10
openIssues: 13
closedIssues: 423
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2020-10-15T14:20:12Z"
lastCommitAt: "2026-12-10T15:23:22Z"
lastReleaseAt: "2021-11-16T00:20:25Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 89
maintainers: ["mellelieuwes", "JoeriDijkstra"]
openGraphImageUrl: "https://opengraph.githubassets.com/41303c7246b9a1d484df6aa1fc8ac828e19b06ae632bc12a35213e9279c0eab3/eyra/mono"
---

# Eyra Mono

Codebase used by the Next platform, which is also available for self hosting (see [bundles](https://github.com/eyra/mono#bundles)).

## Projects

* Core

## Core

Project implementing a SaaS platform based on interlinked modules called Systems. These Systems are composed into Bundles to form specific deployments. Deployments use config to expose a set of features (web pages) to the public.

### Systems (shortlist)

* Bookkeeping
* Budget
* Advert
* Assignment
* Lab
* Questionnaire
* Pool
* ..

### Bundles

* Next

Primary bundle with all features available. Next is configured and hosted by Eyra.

* Self

Customizable bundle that can be used to run Core on one of your own servers.
See [core/mica_saas/README.md](https://github.com/eyra/mono/blob/HEAD/core/mica_saas/README.md) for detailed instructions.

## Testing

### Unit Tests
```bash
cd core
mix test --warnings-as-errors
```

### E2E Tests (Playwright)
Browser-based end-to-end tests for user flows.
```bash
cd core/test/e2e
npm install
npx playwright test
```
See [core/test/e2e/README.md](https://github.com/eyra/mono/blob/HEAD/core/test/e2e/README.md) for configuration options.
