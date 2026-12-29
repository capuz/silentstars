---
repo: "DFXswiss/app"
name: "app"
description: "DFX services page to buy, sell and convert"
readmeQualityOk: true
url: "https://github.com/DFXswiss/app"
homepage: "https://app.dfx.swiss"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 10
forks: 12
openIssues: 112
closedIssues: 50
watchers: 1
contributors: 21
recentReleases: 0
createdAt: "2023-03-30T04:32:14Z"
lastCommitAt: "2026-12-29T11:43:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 80
maintainers: ["dfx-agent[bot]", "TaprootFreakAI", "joshuakrueger-dfx"]
openGraphImageUrl: "https://opengraph.githubassets.com/7974b4c84f4aee2b25a595319e0b5678c56edfe2d484aca7421050ed87081687/DFXswiss/app"
---

# DFX Services

Reusable web widget to buy, sell and swap crypto assets

## Where wallet logic lives

Wallet logic, data preparation, and calculations belong in
[DFXswiss/wallet-api](https://github.com/DFXswiss/wallet-api). This repository stays a thin client for that wallet.
The binding rule is [CONTRIBUTING.md](https://github.com/DFXswiss/app/blob/HEAD/CONTRIBUTING.md#where-the-logic-lives).

## Local Development

### Prerequisites

- **Node.js** (LTS version) - [Download](https://nodejs.org)
- **DFX API** running locally - see [API repository](https://github.com/DFXswiss/backend#local-development)

### Quick Start

```bash
# 1. Start the API first (in the backend repository; local folder is still named api)
cd ../api
docker-compose up -d
npm run start:local

# 2. Then start the app (in this repository)
cd ../app
npm install
npm run start
```

The app will be available at http://localhost:3001

### Configuration

Copy `.env.sample` to `.env` and adjust as needed:

```bash
cp .env.sample .env
```
