---
repo: "cbomkit/cbomkit"
name: "cbomkit"
description: "A toolset for dealing with Cryptography Bill of Materials (CBOM)"
readmeQualityOk: true
url: "https://github.com/cbomkit/cbomkit"
language: "Java"
languages: ["Java"]
languagePcts: [70]
topics: ["cbom", "cbom-tool", "crypto-scanner", "cryptographic-inventory", "cryptography", "cryptography-bom", "post-quantum", "post-quantum-cryptography", "quantum-safe", "sbom"]
stars: 190
forks: 73
openIssues: 11
closedIssues: 42
watchers: 9
contributors: 17
recentReleases: 0
createdAt: "2024-09-17T07:53:35Z"
lastCommitAt: "2026-12-08T13:42:27Z"
lastReleaseAt: "2025-03-24T15:19:16Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 39
maintainers: ["dependabot[bot]", "n1ckl0sk0rtge", "san-zrl"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d7a393947ad78c77a40805bf152000f96c8e60ad1fb1b4d93448c6ae407480d/cbomkit/cbomkit"
---

# CBOMkit

CBOMkit scans source code for cryptographic assets and records them in CycloneDX Cryptography Bills of Materials (CBOMs). Use the web app to explore assets and their source locations, or use the API to store CBOMs and run quantum-safety checks.

## Quick start

Clone the repository and prepare the environment file for Docker Compose or Podman Compose.

```sh
git clone https://github.com/cbomkit/cbomkit.git
cd cbomkit
cp .env.production.example .env.production
```

Set `DB_USERNAME` and `DB_PASSWORD` in `.env.production`, then start the latest release.

```sh
make production
```

Open the web app at <http://localhost:8001>. The API status endpoint is at <http://localhost:8081/api>.
