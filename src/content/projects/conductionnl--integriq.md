---
repo: "ConductionNL/integriq"
name: "integriq"
description: "Provides gateway and service bus functionality like mapping, translation and synchronisation of data"
readmeQualityOk: true
url: "https://github.com/ConductionNL/integriq"
homepage: "http://openconnector.conduction.nl/"
language: "PHP"
languages: ["PHP"]
languagePcts: [85]
stars: 9
forks: 6
openIssues: 131
closedIssues: 763
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2024-08-24T06:13:41Z"
lastCommitAt: "2026-12-27T15:10:21Z"
lastReleaseAt: "2024-09-22T20:22:47Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 82
maintainers: ["rubenvdlinde", "Rubenclaude-conduction", "juanclaude-conduction"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0ce2dec225c1a7f7694c6c45b7b441f0b4897cef473f7ee0716f9d871c2f60e/ConductionNL/integriq"
---

---

Mirror: https://codeberg.org/Conduction/integriq (read-only; work and issues on GitHub)

Integriq brings enterprise service bus (ESB) capabilities natively into Nextcloud. Define external API connections as sources, expose your own API endpoints, transform data with flexible mappings, and keep systems in sync through scheduled or event-driven synchronizations — all from within your Nextcloud instance. It supports REST, SOAP, and XML APIs with OAuth, JWT, and API key authentication out of the box. Install it from the [Nextcloud App Store](https://apps.nextcloud.com/apps/integriq).

Integriq requires the [OpenRegister](https://github.com/ConductionNL/openregister) app as a runtime dependency. Every entity (source, endpoint, mapping, synchronization, consumer, job, event, call log) is persisted as an OpenRegister object, and the controllers inject OpenRegister's `ObjectService` as a required dependency — Integriq does not function without it. `src/manifest.json` declares `"dependencies": ["openregister"]` accordingly.
