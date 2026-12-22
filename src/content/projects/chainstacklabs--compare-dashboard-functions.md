---
repo: "chainstacklabs/compare-dashboard-functions"
name: "compare-dashboard-functions"
description: "Serverless solution for monitoring RPC nodes response time across different blockchains and regions using Vercel Functions"
readmeQualityOk: true
url: "https://github.com/chainstacklabs/compare-dashboard-functions"
homepage: "https://compare.chainstack.com/dashboard"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["blockchain", "web3"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 2
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2024-12-20T19:36:29Z"
lastCommitAt: "2026-12-22T08:54:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 65
maintainers: ["smypmsa", "dependabot[bot]", "easeev"]
openGraphImageUrl: "https://opengraph.githubassets.com/6cd6762f16617a1ad7483421ad74f0e19f9757c6445343ac04ab8180667aef95/chainstacklabs/compare-dashboard-functions"
---

# Chainstack Compare: RPC probes

Vercel cron functions that probe RPC providers across blockchains and regions and push the results to Grafana Cloud. The data feeds [Chainstack Compare](https://compare.chainstack.com/?utm_source=github&utm_medium=referral&utm_campaign=compare-dashboard-functions); the page itself lives in [performance-tool-client](https://github.com/chainstacklabs/performance-tool-client).

📊 [Live dashboard](https://chainstack.grafana.net/public-dashboards/65c0fcb02f994faf845d4ec095771bd0?orgId=1) | 📚 [Documentation](https://docs.chainstack.com/docs/chainstack-compare-dashboard?utm_source=github&utm_medium=referral&utm_campaign=compare-dashboard-functions)

Chains: Ethereum, Base, Arbitrum, BNB Smart Chain, Solana, Hyperliquid, Robinhood, Arc.
Regions: Frankfurt (fra1), US West (pdx1), Singapore (sin1), Tokyo (hnd1).

## What gets measured

Most series share the metric `response_latency_seconds` and differ by the `metric_type` tag:
