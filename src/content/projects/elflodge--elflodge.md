---
repo: "elflodge/elflodge"
name: "elflodge"
description: "Hundreds of agents working unattended. One job API. Run sandboxed agents in parallel on your own machine, without a costly fleet of hosted sandboxes. Send a task or a whole batch; get structured results your code can use."
readmeQualityOk: true
url: "https://github.com/elflodge/elflodge"
homepage: "https://elflodge.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["ai-agents", "batch-processing", "cli", "json-schema", "llm", "self-hosted", "automation", "data-extraction", "pi", "sandbox"]
stars: 12
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-24T20:52:05Z"
lastCommitAt: "2026-12-29T07:15:16Z"
lastReleaseAt: "2026-11-11T15:40:13Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 62
maintainers: ["lodgekeeper", "dependabot[bot]", "elflodge-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/61a1eee0bad847dc5f78eb51c8fe646359e217bc8dcc4bd0d8ff9e327344295b/elflodge/elflodge"
---

Elflodge

**Hundreds of agents working unattended. One job API.**

[Website](https://elflodge.com) · [](https://www.npmjs.com/package/elflodge) [](https://github.com/elflodge/elflodge/blob/main/LICENSE)

Run sandboxed agents in parallel on your own machine, without a costly fleet of hosted sandboxes. Send a task or a whole batch; get structured results your code can use.

Define the agent's instructions and output schema once. Each job runs [Pi](https://github.com/earendil-works/pi) with real files and shell commands in its own sandbox, returning JSON checked against your schema or a failure with its reason. The first five jobs run before the rest, and a Batch pauses itself when too many fail.

Given a folder of invoices and a JSON Schema for what you want from each, one command runs them all:

```sh
npx elflodge batches submit \
  --id invoices \
  --each invoices/*.pdf \
  --instructions "Extract the supplier, number, currency and total." \
  --output-schema invoice.schema.json \
  --wait \
  --output-dir ./results
```

Here it is with 500 invoices, the Runner on one 4 GB server, the model's replies replayed from a recording and the wait sped up:
