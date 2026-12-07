---
repo: "melosso/beacon"
name: "beacon"
description: "A consent (opt-out) management platform. Handle email consent states independently from any ERP, CRM or platform."
readmeQualityOk: true
url: "https://github.com/melosso/beacon"
homepage: "https://melosso.github.io/beacon/"
language: "C#"
languages: ["C#"]
languagePcts: [100]
topics: ["api", "consent-management", "european", "marketing", "windows-server", "automation", "permissions", "opt-out", "newsletter", "opt-in"]
stars: 15
forks: 0
openIssues: 1
closedIssues: 29
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-03T08:00:39Z"
lastCommitAt: "2026-12-07T13:59:18Z"
lastReleaseAt: "2026-02-06T05:59:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 62
maintainers: ["hawkinslabdev", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1148654805/4bc0e93b-13fc-476a-b22d-d63cdb29dcc4"
---

Beacon is a lightweight service for email consent and opt-out management.

- Documentation: [Github Pages](https://melosso.github.io/beacon)
- Deploy: [Install Beacon](#getting-started)
- Demo: [Visit Instance](https://beacon-demo.melosso.com/)

Store your consent and communication preferences independently of any CRM, ERP, and marketing automation tools. Beacon generates signed, expiring opt-out links, validates them, and exposes consent status through a REST API.

## What is Beacon?

Beacon serves as a **single source of truth** for consent and communication preferences, decoupling user choices from your sending tools. Permissions are grouped in **Buckets** (for example, newsletters or campaigns). Recipients manage preferences through signed, embeddable links.

#### **How it works**
- Generates cryptographically signed opt-out URLs.
- Validates opt-out links by signature. The preference page shows the stored consent.
- Requires no consent logic in sending systems.
