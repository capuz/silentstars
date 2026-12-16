---
repo: "stigmer/stigmer"
name: "stigmer"
description: "The open-source backend for the agents in your product."
readmeQualityOk: true
url: "https://github.com/stigmer/stigmer"
homepage: "https://stigmer.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
topics: ["agents", "golang", "mcp", "open-source", "python", "ai-agents", "java", "llm", "multi-tenant", "sandbox"]
stars: 133
forks: 10
openIssues: 585
closedIssues: 1448
watchers: 0
contributors: 8
recentReleases: 10
createdAt: "2026-01-17T23:54:27Z"
lastCommitAt: "2026-12-16T09:08:01Z"
lastReleaseAt: "2026-11-27T02:07:07Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 94
undervaluedScore: 45
maintainers: ["whysosuresh", "wonderg", "Pavanmandavilli"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1136576010/c4a911df-247a-48ca-bcf4-de4371eeb327"
---

# Stigmer

**The open-source backend for the agents in your product.** It runs behind
your app, the way your database does. Each of your customers gets an agent with
its own computer, one that works on a job for hours, asks before acting and
keeps their data apart from every other customer's.

Run it yourself on a laptop, one server or Kubernetes, or use Stigmer Cloud.
Agents run on your own model provider key.

Stigmer is in Beta: things may change, and your work is kept. Tell us what
breaks. [What Beta means](https://stigmer.ai/docs/beta).

## Quick start

An accounting product's customer uploads a ledger, and an agent hands back a
variance report as a file:

```bash
brew install stigmer/tap/stigmer
export ANTHROPIC_API_KEY=<your Anthropic API key>
stigmer up
curl -fsSLO https://raw.githubusercontent.com/stigmer/stigmer/main/examples/variance-report/variance-reporter.yaml
curl -fsSLO https://raw.githubusercontent.com/stigmer/stigmer/main/examples/variance-report/ledger.csv
stigmer apply -f variance-reporter.yaml
stigmer run variance-reporter --attach ledger.csv --download ./out --until turn -m "Review this quarter's ledger."
cat out/variance-report.md
```
