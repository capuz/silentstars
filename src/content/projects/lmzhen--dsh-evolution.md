---
repo: "lmzhen/dsh-evolution"
name: "dsh-evolution"
description: "Hermes-inspired agent self-evolution plugin family, purpose-built for DeepSeek Harness"
readmeQualityOk: true
url: "https://github.com/lmzhen/dsh-evolution"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["agent", "deepseek", "dsh", "self-evolution", "hermes-inspired", "dsh-plugin"]
stars: 12
forks: 5
openIssues: 1
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-08-16T10:05:03Z"
lastCommitAt: "2026-11-30T14:10:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 51
maintainers: ["lmzhen"]
openGraphImageUrl: "https://opengraph.githubassets.com/afdcadae36ef60d07d728ffc8f3affed2c0d60a47a620c78e1cbca908c4dac0d/lmzhen/dsh-evolution"
---

# dsh-evolution

## What is this plugin for?

The plugin is designed to generate skills automatically and manage their full lifecycle, with an emphasis on retaining capabilities that are specific to a user and a project. It is task-oriented: the model builds and maintains a private set of skills for the user's environment, preferences and working procedures, improving its fit for those tasks.

That lifecycle includes creation, discovery, use, revision after review, restructuring, merging, archiving and restoration. These are independent capabilities rather than stages every skill must pass through. The plugin also provides budgeted memory for project facts and user preferences across sessions.

It does not modify or train the model, and it does not provide a hosted model service. DSH's configured model performs the semantic work, while the plugin's write gates, snapshots, history and approval mechanisms constrain changes and recovery.

## Platform line

**Validated platform line: DSH `0.2.2-rc.5`.**
