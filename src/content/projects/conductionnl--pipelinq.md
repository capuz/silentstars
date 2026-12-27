---
repo: "ConductionNL/pipelinq"
name: "pipelinq"
description: "Client and request management Nextcloud app — thin client on OpenRegister"
readmeQualityOk: true
url: "https://github.com/ConductionNL/pipelinq"
language: "PHP"
languages: ["PHP", "JavaScript"]
languagePcts: [66, 20]
stars: 8
forks: 2
openIssues: 362
closedIssues: 1012
watchers: 0
contributors: 16
recentReleases: 0
createdAt: "2026-02-18T06:21:03Z"
lastCommitAt: "2026-12-27T15:18:31Z"
lastReleaseAt: "2026-08-06T10:53:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 66
maintainers: ["rubenvdlinde", "bobdebouwer-conduction", "juanclaude-conduction"]
openGraphImageUrl: "https://opengraph.githubassets.com/39580cdd5f0848f59b635888a32eb8be01fa03ea6301c858e3eaf75f61fac016/ConductionNL/pipelinq"
---

---

Mirror: https://codeberg.org/Conduction/pipelinq (read-only; work and issues on GitHub)

Pipelinq brings CRM capabilities natively into Nextcloud. Track clients and organizations, manage leads through visual kanban pipelines, capture service requests before they become formal cases, and log every interaction — without leaving your Nextcloud workspace. Install it from the [Nextcloud App Store](https://apps.nextcloud.com/apps/pipelinq).

📚 **[Step-by-step tutorials](https://pipelinq.conduction.nl/docs/category/tutorials)** — user + admin walkthroughs with screenshots, kept in sync with the live UI via the [journeydoc](https://github.com/ConductionNL/hydra/blob/development/openspec/architecture/adr-030-journeydoc-pattern.md) capture spec defined in hydra.

It pairs naturally with [Procest](https://github.com/ConductionNL/procest) to form a complete intake-to-resolution workflow: Pipelinq handles the customer-facing side, Procest handles the internal case processing.

> **Requires:** [OpenRegister](https://github.com/ConductionNL/openregister) — all data is stored as OpenRegister objects (no own database tables).
