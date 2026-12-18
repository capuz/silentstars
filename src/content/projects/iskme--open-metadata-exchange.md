---
repo: "ISKME/Open-Metadata-Exchange"
name: "Open-Metadata-Exchange"
description: "Distributed / Decentralized Network for Open Metadata Exchange"
readmeQualityOk: true
url: "https://github.com/ISKME/Open-Metadata-Exchange"
homepage: "https://iskme.github.io/Open-Metadata-Exchange/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [65]
topics: ["exchange", "metadata", "oer", "oer-resources", "mesh-networks"]
stars: 20
forks: 9
openIssues: 22
closedIssues: 28
watchers: 2
contributors: 14
recentReleases: 0
createdAt: "2024-08-31T21:08:12Z"
lastCommitAt: "2026-12-18T15:06:46Z"
lastReleaseAt: "2026-04-27T06:21:03Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 67
maintainers: ["Skyab123", "aa-iskme", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/825891720473fe6c612efb02acc5f43b7aa171d72340f17b8ad9c48104f03f42/ISKME/Open-Metadata-Exchange"
---

# OME Readme

Distributed / Decentralized Network for Open Metadata Exchange

* Project: <https://www.iskme.org/open-metadata-exchange-ome>
* Documentation: <https://iskme.github.io/Open-Metadata-Exchange>

## High-level "what connects to what"

```mermaid
sequenceDiagram
	participant Browser
	participant FE2-on-NodeServer
	participant FastAPI-Server
	participant InterNetNews

	Browser->>FE2-on-NodeServer: GET localhost:4000/imls
	FE2-on-NodeServer->>Browser: index.html from React app
	Browser->>FE2-on-NodeServer: API calls (it's proxied in DEV mode)
	FE2-on-NodeServer->>FastAPI-Server: Forwarded API calls
	FastAPI-Server->>InterNetNews: Query as appropriate
        InterNetNews->>FastAPI-Server: Metadata response
	FastAPI-Server->>FE2-on-NodeServer: API Data response
	FE2-on-NodeServer->>Browser: API Data response
```

## Run the components

For local development and testing, start an INN2 server, a FastAPI server, and the React front end with:

Create `config.json` and the file `ome_db_password` first, see [INSTALL.md](https://github.com/ISKME/Open-Metadata-Exchange/blob/HEAD/INSTALL.md).

```bash
docker compose build
docker compose up
open http://localhost:5001
```
