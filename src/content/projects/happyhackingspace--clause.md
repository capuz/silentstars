---
repo: "HappyHackingSpace/clause"
name: "clause"
description: "A command-line tool that automatically fetches, analyzes, and scores website privacy policies using AI to highlight strengths, risks, and recommendations."
readmeQualityOk: true
url: "https://github.com/HappyHackingSpace/clause"
homepage: "https://happyhackingspace.github.io/clause/"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["privacy", "security"]
stars: 6
forks: 3
openIssues: 2
closedIssues: 100
watchers: 2
contributors: 10
recentReleases: 0
createdAt: "2025-01-28T18:23:27Z"
lastCommitAt: "2026-12-24T10:50:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 87
maintainers: ["dogancanbakir", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1203dfcb068a010d48e78f9c383255bc80fedd89aeed55ef627965a7a520cdd/HappyHackingSpace/clause"
---

# Clause

  https://github.com/HappyHackingSpace/clause/stargazers
)
  https://github.com/HappyHackingSpace/clause/network
)

English · [Kurmancî](https://github.com/HappyHackingSpace/clause/blob/HEAD/README.kmr.md)

**Clause** reads a website's privacy policy and terms of service and grades them, quoting the text behind every
finding.

Give it a site: it finds the document, fetches clean text, has a language model score it against a rubric,
keeps only the findings whose quotes really appear in the text, and turns the scores into an A to E grade with
named clauses ("Trains AI on your content", "Forces arbitration"), legal checklists, and recommendations. It
runs as a CLI, a Python library, an HTTP API, an MCP server for AI assistants, and a browser extension, with
any OpenAI-compatible model, including local ones.

```bash
uv run clause github.com                    # grade the privacy policy
uv run clause github.com --doc-type terms   # or the terms of service
uv run clause ask github.com "Do they sell my data?"
```
