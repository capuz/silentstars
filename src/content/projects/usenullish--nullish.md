---
repo: "usenullish/nullish"
name: "nullish"
description: "Swiss accounting with an AI assistant"
readmeQualityOk: true
url: "https://github.com/usenullish/nullish"
homepage: "https://nullish.ch"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
stars: 24
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-05T17:43:36Z"
lastCommitAt: "2026-12-08T13:41:31Z"
lastReleaseAt: "2026-11-09T06:36:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 46
maintainers: ["peterpeterparker"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b91dc032bcb2e8990695c115a6a39b0bc33b44c44c0c4b57ca3e17044efbe29/usenullish/nullish"
---

## ⭐️ Description

[nullish](https://nullish.ch) is an accounting app for Switzerland, with all the boring stuff, like invoices, QR-bills, bank reconciliation, VAT and year-end closing, plus an assistant you can talk to.

It is open source and self-hostable.

> **Warning**
>
> **Status: alpha.** Things move fast, expect breaking changes.

- 🚀 Getting started [[Docs](https://nullish.ch/en/getting-started/)]
- 💬 Assistant [[Docs](https://nullish.ch/en/assistant/)]
- 🧾 Billing [[Docs](https://nullish.ch/en/billing/)]
- 🏦 Banking [[Docs](https://nullish.ch/en/banking/)]
- 📒 Accounting [[Docs](https://nullish.ch/en/accounting/)]
- 📦 Migration [[Docs](https://nullish.ch/en/migration/)]
- 🔌 REST API [[Docs](https://nullish.ch/en/developers/api/)]
- 🤖 MCP [[Docs](https://nullish.ch/en/developers/mcp/)]
- 🏠 Self-hosting [[Docs](https://nullish.ch/en/developers/self-hosting/)]

## 🧪 Local Development

> **Note**
>
> Requires [Bun](https://bun.sh) and Docker.

```bash
bun install --frozen-lockfile
```

Run the database:

```bash
bun run env:dev
```

Run the API:

```bash
cd packages/server && bun run dev
```

Run the client:

```bash
cd packages/client && bun run dev
```
