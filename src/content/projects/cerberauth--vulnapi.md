---
repo: "cerberauth/vulnapi"
name: "vulnapi"
description: "Open-source DAST for REST and GraphQL APIs: scans OpenAPI contracts for JWT, authentication and broken access control issues."
readmeQualityOk: true
url: "https://github.com/cerberauth/vulnapi"
homepage: "https://www.cerberauth.com/vulnapi/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["jwt", "vulnerability-scanners", "cybersecurity", "dast", "graphql", "openapi", "security-scanner", "security-tools", "api-security", "api-testing"]
stars: 296
forks: 40
openIssues: 53
closedIssues: 66
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2023-08-22T09:09:47Z"
lastCommitAt: "2026-12-27T16:42:07Z"
lastReleaseAt: "2024-03-25T23:02:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded", "under_pressure"]
healthScore: 86
undervaluedScore: 38
maintainers: ["emmanuelgautier", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/57d2a197d9fd27f1e486f30188cbe2ba27d711d8524d9924e9f659e06d69395a/cerberauth/vulnapi"
fundingLinks: ["GITHUB:https://github.com/emmanuelgautier", "BUY_ME_A_COFFEE:https://buymeacoffee.com/emmanuelgautier"]
---

---

# VulnAPI: An API Security Vulnerability Scanner

VulnAPI is an Open-Source DAST designed to help you scan your APIs for common security vulnerabilities and weaknesses.

By using this tool, you can detect and mitigate security vulnerabilities in your APIs before they are exploited by attackers.

📖 Documentation: [www.cerberauth.com/docs/vulnapi/](https://www.cerberauth.com/docs/vulnapi/)

## Installation

Before making your first scan with VulnAPI, you have to download and install it. Please follow the instructions on the [Installation documentation](https://www.cerberauth.com/docs/vulnapi/installation/) page.

## Documentation

Before scanning, you can discover target API useful information by using the `discover` command.

The Vulnerability Scanner CLI offers two methods for scanning APIs:
* **Using Curl-like CLI**: This method involves directly invoking the CLI with parameters resembling curl commands.
* **Using OpenAPI Contracts**: This method utilizes OpenAPI contracts to specify API endpoints for scanning.

### Discover Command

To discover target API useful information, leaked files and well-known path execute the following command:
