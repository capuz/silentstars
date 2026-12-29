---
repo: "hollylewis977-ui/Research-Workspace"
name: "Research-Workspace"
description: "A shared research agent workspace for reproducible experiments, mathematical proofs, and paper writing, with project memory, evidence tracking, and automated research rounds."
readmeQualityOk: true
url: "https://github.com/hollylewis977-ui/Research-Workspace"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 142
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-02T07:31:23Z"
lastCommitAt: "2026-12-29T08:09:20Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 72
undervaluedScore: 16
maintainers: ["hollylewis977-ui"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e98ed1547f6ccb40ccb16132c3a61ecae301db9ef82ef74a2d2f770c4c718a8/hollylewis977-ui/Research-Workspace"
---

# Research Workspace

Research Workspace is a file-based research agent for projects that span more than one conversation or experiment. It keeps the research question, code location, evaluation rules, evidence, and next decision together. Use it interactively with an agent or run bounded research rounds with the Codex CLI.

## How a research round works

```mermaid
flowchart TD
    A["Start with a question or reopen a project"] --> B["Read the project brief, source map, and latest journal entry"]
    B --> C{"How should the task run?"}
    C -->|"Interactive"| D["Work through the task in the current session"]
    C -->|"Automated"| E["Run a bounded Codex round from a task profile"]
    D --> F["Save the result and its evidence"]
    E --> F
    F --> G["Compare the result with the acceptance criteria"]
    G --> H["Append the outcome, evidence link, and next action"]
    H -->|"Continue the study"| B
```
