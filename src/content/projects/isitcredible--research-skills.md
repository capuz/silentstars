---
repo: "isitcredible/research_skills"
name: "research_skills"
description: "Agent skills developed by The Catalogue of Errors Ltd"
readmeQualityOk: true
url: "https://github.com/isitcredible/research_skills"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 44
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-26T20:45:53Z"
lastCommitAt: "2026-12-12T18:56:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 17
maintainers: ["joefrancis505"]
openGraphImageUrl: "https://opengraph.githubassets.com/359de3bc060c0e1f1fccc7bdbd143c06b9180ff14cf459771cee79370ab29a93/isitcredible/research_skills"
---

# research_skills

Agent skills developed by The Catalogue of Errors Ltd
([isitcredible.com](https://isitcredible.com)). Each top-level folder is one skill.
For now the repository holds three, which together review a research paper.

## What they do

Give an agent a published economics paper, its appendix, and its replication package,
and these skills find out what the paper's evidence actually supports.

- **`review`** reads the paper and its earlier drafts, checks the code against the
  text, re-runs the replication package, audits how the data were built, and tests the
  results for fragility. A fresh agent then challenges every finding. Last, one agent
  decides, claim by claim, whether the paper's evidence supports it as printed, only in
  a narrower form, or not at all.
- **`audit-review`** checks the finished review for gaps and mechanical errors (a
  number that does not match its log, a misquoted page), and corrects them. It also
  takes in new evidence added to a review after the fact.
