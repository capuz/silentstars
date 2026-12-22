---
repo: "Opencomplai/opencomplai"
name: "opencomplai"
description: "Code-First AI Compliance. The open-source regulatory engine for the EU AI Act. Automate your risk assessments directly within your CI/CD pipeline."
readmeQualityOk: true
url: "https://github.com/Opencomplai/opencomplai"
homepage: "https://opencomplai.com/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["ai", "ai-governance", "ai-governance-tools", "ai-safety", "ai-tools", "cli", "cli-tool", "compliance", "compliance-as-code", "compliance-automation"]
stars: 20
forks: 11
openIssues: 34
closedIssues: 65
watchers: 0
contributors: 13
recentReleases: 2
createdAt: "2026-06-14T15:18:31Z"
lastCommitAt: "2026-12-22T10:37:36Z"
lastReleaseAt: "2026-10-08T17:10:09Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 56
maintainers: ["OpenComplaiCTO", "HasanAlHalabi", "ythoumaOfficial"]
openGraphImageUrl: "https://opengraph.githubassets.com/cf63e6e68ab829d9d31738d73f764cead9c40e881153b3c986ee91a4e594dcd1/Opencomplai/opencomplai"
discussionCount: 6
---

# OpenComplAI: Compliance-as-Code for AI Pipelines

**Stop manual audits → Start shipping.**

OpenComplAI brings AI compliance directly into your CI/CD pipeline, turning fragmented legal mandates into automated, machine-readable "Pre-Ship Checks." The EU AI Act is evaluated natively (a few rows still await external review of their mapping); NIST AI RMF 1.0 is evaluated from the same evidence, mapping pending external review.

**Not sure whether the EU AI Act applies to your AI system?** [Try the free EU AI Act checker](https://opencomplai.com/resources/eu-ai-act-checker?utm_source=github&utm_medium=readme&utm_campaign=checker-launch): rules-based, a few minutes, not legal advice.

## Quick Start

Get your first compliance check running in **under 15 minutes**:

```bash
pip install opencomplai
```

This installs the CLI, core rule engine, and SDK with a stable API contract (see
[CHANGELOG](https://github.com/Opencomplai/opencomplai/blob/HEAD/CHANGELOG.md) for exit-code and artifact-schema guarantees). Prefer an
isolated install? `uv tool install opencomplai` or `pipx install opencomplai` work too.
