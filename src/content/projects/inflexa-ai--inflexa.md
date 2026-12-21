---
repo: "inflexa-ai/inflexa"
name: "inflexa"
description: "Local-first CLI for reproducible biological analysis, with provenance tracked on every step."
readmeQualityOk: true
url: "https://github.com/inflexa-ai/inflexa"
homepage: "https://inflexa.ai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agentic-ai", "agentic-orchestration", "bioinformatics", "computational-biology", "drug-discovery", "translational-medicine", "provenance", "reproducibility", "inflexa"]
stars: 40
forks: 4
openIssues: 92
closedIssues: 282
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-06-11T10:10:07Z"
lastCommitAt: "2026-12-21T13:46:35Z"
lastReleaseAt: "2026-07-20T15:26:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 40
maintainers: ["krajla", "vivere-dally", "radutanasa"]
openGraphImageUrl: "https://opengraph.githubassets.com/099ac7ca8b2386cd15c37fe77aa0e816fe305bf6de537def055021f48d96494f/inflexa-ai/inflexa"
discussionCount: 1
---

A chat window gives you an answer. Inflexa gives you the analysis.<br />
  An open-source AI agent for omics data. It runs on your machine.<br />
  Use your Claude, OpenAI, or Gemini account, or a local model.

## From question to result

The demo above uses GSE4115, a public study of airway cells from smokers with and without lung cancer.

**1. Ask about the data.** Inflexa reads the files and describes the study: the platform, the samples, the covariates, and the case and control split.

**2. Read the plan before the analysis runs.** For the demo, Inflexa wrote this plan (an excerpt):

> - **T1S2** — Covariate-adjusted limma DE (cancer vs no-cancer, adjusting for age/gender/race/smoking/packyears on the 163 complete samples), with an unadjusted 192-sample contrast as sensitivity check.
> - **T1S3** — GO BP/CC/MF over-representation of the DE genes.
> - **T2S1** — Leak-free cross-validated classifier (feature selection inside folds only), reporting AUC/sensitivity/specificity + signature stability.

Ask for changes. Inflexa asks for your approval before it runs the plan.
