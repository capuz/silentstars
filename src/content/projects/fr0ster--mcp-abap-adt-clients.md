---
repo: "fr0ster/mcp-abap-adt-clients"
name: "mcp-abap-adt-clients"
description: "ADT clients for SAP ABAP systems - Read-only, CRUD, and Management operations"
readmeQualityOk: true
url: "https://github.com/fr0ster/mcp-abap-adt-clients"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 6
forks: 4
openIssues: 2
closedIssues: 47
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2025-11-13T08:44:46Z"
lastCommitAt: "2026-12-29T08:06:02Z"
lastReleaseAt: "2025-11-23T13:43:09Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors"]
healthScore: 99
undervaluedScore: 89
maintainers: ["fr0ster"]
openGraphImageUrl: "https://opengraph.githubassets.com/4d754ccd2b95b0846652e750d32b3016d508974fe35dd6b973702e8b6741c089/fr0ster/mcp-abap-adt-clients"
---

# mcp-abap-adt-clients

The repository of four packages, each with its README and CHANGELOG in its directory:

- [`packages/interfaces-adt`](https://github.com/fr0ster/mcp-abap-adt-clients/blob/HEAD/packages/interfaces-adt/README.md) — `@mcp-abap-adt/interfaces-adt`,
  the ADT contracts the clients implement: object operations, the ADT type tables per release
  variant, `IAdtResponse` and the error codes. Types and constants only. It is developed here from
  34.9.0 on, with its history from the interfaces repository. It is published first and on its own,
  for a consumer that needs only the contracts;
- [`packages/adt-clients`](https://github.com/fr0ster/mcp-abap-adt-clients/blob/HEAD/packages/adt-clients/README.md) — `@mcp-abap-adt/adt-clients`, the ADT
  clients for SAP ABAP systems;
- [`packages/adt-clients-legacy`](https://github.com/fr0ster/mcp-abap-adt-clients/blob/HEAD/packages/adt-clients-legacy/README.md) —
  `@mcp-abap-adt/adt-clients-legacy`, the clients for legacy systems (SAP_BASIS 7.40,
  measured on 7.40 SP04, over RFC only).
