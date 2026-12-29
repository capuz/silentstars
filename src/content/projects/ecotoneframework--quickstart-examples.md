---
repo: "ecotoneframework/quickstart-examples"
name: "quickstart-examples"
description: "Examples for Ecotone Quickstart"
readmeQualityOk: true
url: "https://github.com/ecotoneframework/quickstart-examples"
language: "PHP"
languages: ["PHP"]
languagePcts: [100]
topics: ["ddd", "demo", "eda", "event-sourcing", "messaging", "php"]
stars: 33
forks: 5
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2021-03-06T19:13:23Z"
lastCommitAt: "2026-12-29T10:25:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 75
undervaluedScore: 40
maintainers: ["ecotoneframework-bot", "dgafka"]
openGraphImageUrl: "https://opengraph.githubassets.com/74f7f677694c11ecb2b224e5ae77cf813f5be631022585b5e1d28336d177ba31/ecotoneframework/quickstart-examples"
---

# Ecotone Quickstart Examples

> **This is a read only repository.** Issues and pull requests are disabled here. Please [open an issue at Ecotone-Dev](https://github.com/ecotoneframework/ecotone-dev/issues), and we will review it and create a solution for it.

Runnable examples covering the full Ecotone feature set — handlers, aggregates, sagas, event sourcing, projections, workflows, multi-tenancy, outbox, and more. Each example is self-contained and runs end-to-end in seconds.

```bash
docker compose up -d && docker exec -it ecotone-quickstart /bin/bash
```

Then pick any example directory and run it:

```bash
composer install
php run_example.php
```
