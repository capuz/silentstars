---
repo: "fathom-lab/styxx"
name: "styxx"
description: "Instruments that check what AI agents claim against committed bytes. The diff gate reads a PR summary against its diff and reports by default. EXTERNAL-1 upheld 23 of 100 sampled accusations, precision 0.23 (85 path claims, styxx 7.47.0; path accusations withheld since). Receipts, failures included, are in the repo."
readmeQualityOk: true
url: "https://github.com/fathom-lab/styxx"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["ai-safety", "llm", "interpretability", "agent-tools", "ai-agents", "ci", "code-review", "github-action", "preregistration", "reproducible-research"]
stars: 15
forks: 2
openIssues: 20
closedIssues: 35
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-13T17:03:39Z"
lastCommitAt: "2026-12-21T14:42:13Z"
lastReleaseAt: "2026-04-22T22:17:18Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["claude", "fathomlab", "mvanhorn"]
openGraphImageUrl: "https://opengraph.githubassets.com/d293262ade035c672cf1d46fe059c5add04989a1c3dabdebcba25accedf79c4c/fathom-lab/styxx"
discussionCount: 2
---

# styxx

```
███████╗████████╗██╗   ██╗██╗  ██╗██╗  ██╗
██╔════╝╚══██╔══╝╚██╗ ██╔╝╚██╗██╔╝╚██╗██╔╝
███████╗   ██║    ╚████╔╝  ╚███╔╝  ╚███╔╝
╚════██║   ██║     ╚██╔╝   ██╔██╗  ██╔██╗
███████║   ██║      ██║   ██╔╝ ██╗██╔╝ ██╗
╚══════╝   ╚═╝      ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═╝
```

**An AI agent's summary of its own work is a claim. The diff is the evidence. styxx reads one against the other, and this repo attacks its own numbers before you can.**

```
  the claim              the evidence
  the agent's summary    the diff
            \              /
             \            /
        ┌────────────────────┐
        │   the diff gate    │
        └────────────────────┘
                  │
  ok             the diff agrees
  CONTRADICTED   it does not, with the reason
  ?              no verdict, with the reason
  (not parsed)   left unjudged
```

For each claim it can parse, the diff gate prints `ok`, `CONTRADICTED` or `?`, each with its reason, and it leaves every sentence it cannot parse unjudged. The package also carries instruments that read model hidden states ([the three instruments](https://github.com/fathom-lab/styxx#the-three-instruments)).
