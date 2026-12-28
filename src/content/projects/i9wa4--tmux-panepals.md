---
repo: "i9wa4/tmux-panepals"
name: "tmux-panepals"
description: "A toolkit for AI agents to exchange messages and collaborate in tmux."
readmeQualityOk: true
url: "https://github.com/i9wa4/tmux-panepals"
homepage: "https://pkg.go.dev/github.com/i9wa4/tmux-panepals"
language: "Go"
languages: ["Go"]
languagePcts: [85]
topics: ["agent-orchestration", "ai-agents", "multi-agent", "tmux"]
stars: 6
forks: 0
openIssues: 45
closedIssues: 676
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-01-30T18:50:15Z"
lastCommitAt: "2026-12-28T11:14:20Z"
lastReleaseAt: "2026-02-21T01:15:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 73
maintainers: ["i9wa4", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1146198476/237f995d-7b3c-479e-92c5-4926a72dfa85"
---

# 

A toolkit for autonomous AI agents to collaborate as pen pals in tmux.
[Why an envelope?](https://github.com/i9wa4/tmux-panepals/blob/HEAD/docs/brand/)

```mermaid
flowchart TB
    human[You: objective and criteria] --> entry[Human-facing agent]
    subgraph team[Your existing tmux consoles]
        entry -->|delegate| builder[Build]
        entry -->|request review| reviewer[Review]
        builder -->|results and evidence| entry
        reviewer -->|findings| entry
    end
    entry -->|reconciled result| human
    builder -.-> mail[(Readable Markdown mail)]
    reviewer -.-> mail
```

Keep your clients, models and tool permissions. PanePals supplies explicit
routes, durable delivery, input notifications and correlated replies. Delivery
does not prove task completion; agents reconcile results against your objective.

Our goal is to help you
[delegate work without giving up control](https://github.com/i9wa4/tmux-panepals/blob/HEAD/docs/design/project-direction.md).
You should be able to change your mind, switch agents and step away, then
judge the result without retracing every conversation.
