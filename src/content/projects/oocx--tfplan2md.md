---
repo: "oocx/tfplan2md"
name: "tfplan2md"
description: "Convert terraform plans (json) into human readable markdown for easier review of changes in pull requests."
readmeQualityOk: true
url: "https://github.com/oocx/tfplan2md"
homepage: "https://oocx.github.io/tfplan2md/"
language: "C#"
languages: ["C#", "HTML"]
languagePcts: [56, 30]
topics: ["ai-generated", "cicd", "code-review", "devops", "infrastructure-as-code", "markdown", "pull-requests", "terraform", "azure-devops", "github"]
stars: 175
forks: 12
openIssues: 29
closedIssues: 95
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2025-12-14T22:00:36Z"
lastCommitAt: "2026-12-05T11:29:09Z"
lastReleaseAt: "2025-12-20T19:14:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 40
maintainers: ["oocx", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cdaffb307abd203cb67c10bf4e3f31b3650f2cd690f9116487297a86a4cdc37/oocx/tfplan2md"
discussionCount: 3
---

# tfplan2md

**📘 [Official Website](https://oocx.github.io/tfplan2md/)**

Convert Terraform plan JSON files into human-readable Markdown reports.

**NOTE:** This project was developed 100% with GitHub Copilot to explore how far AI-assisted development can go. All code and specifications were generated with AI support.

## Use Cases

### Pull Request Reviews

Terraform plans are notoriously difficult to review in pull requests:

- **Wall of text output** - Raw `terraform plan` output is verbose and hard to scan
- **No structure** - Changes aren't grouped logically, making it difficult to understand impact
- **Cryptic JSON** - `terraform show -json` provides complete data but is unreadable for humans
- **Index-based diffs** - Changes to lists show as confusing index modifications (e.g., `firewall_rule[2]` deleted, `firewall_rule[1]` modified)
- **Lost context** - Hard to see the big picture: "What's actually changing and why?"

**tfplan2md solves this** by generating clean, readable Markdown reports that:
