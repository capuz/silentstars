---
repo: "rulssss/cloudcosttree"
name: "cloudcosttree"
description: "Open-source AWS cost estimates from your IaC, before you apply"
readmeQualityOk: true
url: "https://github.com/rulssss/cloudcosttree"
homepage: "https://cloudcosttree.com"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["aws", "cli", "cost-management", "cost-optimization", "devops", "finops", "infrastructure-as-code", "terraform", "cost-estimation", "iac"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-07-06T18:05:00Z"
lastCommitAt: "2026-12-08T13:12:59Z"
lastReleaseAt: "2026-12-08T13:41:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 48
maintainers: ["rulssss"]
openGraphImageUrl: "https://opengraph.githubassets.com/00ea375ac6d9a713f6b3f622f51b4cef1a4c1d02656bf09db804c278c6c3d822/rulssss/cloudcosttree"
---

# CloudCostTree

Understand, question, and experiment with what your AWS infrastructure
will cost, before you `terraform apply`. CloudCostTree reads your
infrastructure-as-code (Terraform, CloudFormation, Pulumi, a raw Terraform
state file, or its own YAML/JSON) and renders a cost breakdown, FinOps
savings recommendations, governance/cost policy checks, and a what-if
simulator for testing changes before they hit your cloud bill. AWS-only by
design, CLI-only by design: no multi-cloud, no hosted dashboard, no account
required to see a cost tree.

**Open source.** The CLI core, the VS Code extension and the price-catalog
generator are open source under the Apache License 2.0; the CLI's code is in
[`cli/`](https://github.com/rulssss/cloudcosttree/blob/HEAD/cli/). Everything that works from your own files is in it. Reading
your live AWS account, enforcing cost guardrails and policies, and scoping
IAM policies to exact ARNs make up **CloudCostTree Roots**, the plan for
teams, built into the official binaries (see [Open source vs
Roots](#open-source-vs-roots)).
