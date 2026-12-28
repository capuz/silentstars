---
repo: "ODATANO/ODATANO"
name: "ODATANO"
description: "ODATANO makes the Cardano blockchain accessible over standard OData V4. Built with SAP CAP and Cardano SDKs, it runs standalone or inside an existing landscape, providing secure on-chain data access and transaction execution with enterprise-grade security and auditability"
readmeQualityOk: true
url: "https://github.com/ODATANO/ODATANO"
homepage: "https://odatano.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
topics: ["blockchain", "capire", "cardano", "enterprise-services", "sap", "odatav4", "api-gateway", "sap-btp", "sap-hana"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 50
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-10-17T18:23:23Z"
lastCommitAt: "2026-12-28T07:54:27Z"
lastReleaseAt: "2026-09-07T19:15:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 65
maintainers: ["maxalexweber1"]
openGraphImageUrl: "https://opengraph.githubassets.com/454b1d5210c342492d42aac26d5d75b677bd51310c1cbe36fa2e0e343e67ad87/ODATANO/ODATANO"
discussionCount: 0
---

# Enterprise OData Services for the Cardano Blockchain

**ODATANO** (`@odatano/core`) is an SAP CAP plugin that serves the Cardano blockchain as **OData V4**:
read chain data, build, sign and submit transactions. Funded by
[Cardano Catalyst Fund 14](https://projectcatalyst.io/funds/14/sponsored-by-leftovers/sap-cardano-odata-v4-api-with-cap-and-sap-cardano-sdk).

## Quick Start

In an SAP CAP project:

```bash
npm install @odatano/core @cap-js/sqlite
```

Add to `package.json`:

```json
{
  "cds": {
    "requires": {
      "db": { "kind": "sqlite" },
      "auth": { "users": { "alice": { "roles": ["Read", "Transact", "Sign"] } } },
      "odatano-core": { "network": "preview", "backends": ["koios"] }
    }
  }
}
```

```bash
cds deploy --to sqlite
cds serve
curl -u alice: http://localhost:4004/odata/v4/cardano/NetworkInformation
```
