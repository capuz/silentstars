---
repo: "ZeroLeaks/sdk"
name: "sdk"
description: "Official TypeScript SDK for the ZeroLeaks developer API"
readmeQualityOk: true
url: "https://github.com/ZeroLeaks/sdk"
homepage: "https://zeroleaks.ai/docs/sdk"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-security", "prompt-injection", "red-team", "typescript"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-07-12T01:05:53Z"
lastCommitAt: "2026-12-29T11:57:59Z"
lastReleaseAt: "2026-12-29T11:58:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 44
maintainers: ["x1xhlol"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd10202b8acc2d578fac5403d78be7e0e327ddea22793696f01fec4f38c6920d/ZeroLeaks/sdk"
---

# @zeroleaks/sdk

Official TypeScript SDK for ZeroLeaks. Run hosted red-team scans through your actual application agent, with its model settings, instructions, memory, middleware, tools, and tool execution loop, or against a deployed HTTPS endpoint.

## New in 0.7.2

- Read [execution receipts from SQLite](#check-the-committed-record) with `createSqliteReceiptLedger`. Supply your own read-only connection. The SDK adds no database dependency.
- Pass a protected `reviewedPlan` to [`evaluateReleasePromotion`](#check-an-approved-release-locally) to check the release, required workflows and approval against the plan your team reviewed.
- Workflow checks now account for committed amounts when evaluating cumulative budgets. Missing or ambiguous evidence can leave a check without a verdict.

## New in 0.7.1

Pass the public `mcp-link` descriptor as `requireShieldReceipt` to `evaluateReleasePromotion` to require recent signed decisions for a registered report, policy and tool set. Keep the descriptor and audit anchor independent of the export. A member review is separate. See [release checks](https://zeroleaks.ai/docs/sdk/release-evidence#require-signed-shield-decisions).
