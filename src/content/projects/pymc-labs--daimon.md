---
repo: "pymc-labs/daimon"
name: "daimon"
description: "Daimon governs enterprise agent workflows with tool permissions, independent approvals and verifiable run records."
readmeQualityOk: true
url: "https://github.com/pymc-labs/daimon"
homepage: "https://daimon.pymc-labs.com/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["agents", "ai-agent", "anthropic", "bayesian-inference", "claude", "data-science", "llm", "pymc"]
stars: 26
forks: 8
openIssues: 23
closedIssues: 64
watchers: 0
contributors: 12
recentReleases: 2
createdAt: "2026-07-15T10:44:59Z"
lastCommitAt: "2026-12-19T16:47:28Z"
lastReleaseAt: "2026-12-08T04:38:13Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 50
maintainers: ["rzkyif", "derwells"]
openGraphImageUrl: "https://opengraph.githubassets.com/01d1861910d9804abb11a6e814867b6e24a6b61588109d628cceff137e16eead/pymc-labs/daimon"
---

# Daimon

**The governance layer for enterprise agent workflows**

Define which tools agents can use, require independent approval for changes and verify the record of each workflow run.

[Test a two-person approval](https://github.com/pymc-labs/daimon/blob/HEAD/docs/how-daimon-works.md#test-a-two-person-approval) &nbsp;&nbsp; [Local setup](https://github.com/pymc-labs/daimon/blob/HEAD/docs/quickstart.md)

## One workflow across teams

Two teams run the same workflow. Each sees only the records its data service permits. In this example, two reviewers must approve the result before it can be published.

```mermaid
flowchart TD
    A["Run the reviewed calculation<br/>on permitted records"] --> B{"Two reviewers<br/>approve?"}
    B -->|Yes| C["Publish the result"]
    B -->|Rejection or timeout| D["Stop without<br/>publishing"]
    C -.-> E["Verify the run record<br/>with the CLI"]
    D -.-> E
```

**Access.** Daimon checks [workspace and channel permissions](https://github.com/pymc-labs/daimon/blob/HEAD/docs/permissions.md). Your data service checks which records it can return to that audience.
