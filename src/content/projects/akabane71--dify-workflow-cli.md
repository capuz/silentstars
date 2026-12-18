---
repo: "Akabane71/dify-workflow-cli"
name: "dify-workflow-cli"
description: "A CLI tool that lets AI use Dify-WorkFlow-CLI"
originalDescription: "让AI使用的Dify-WorkFlow-CLI工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Akabane71/dify-workflow-cli"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cli", "dify-tool", "skills", "agent-skills", "cli-anything", "opencli"]
stars: 21
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-04T17:27:37Z"
lastCommitAt: "2026-12-18T09:52:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 30
maintainers: ["Akabane71"]
openGraphImageUrl: "https://opengraph.githubassets.com/86e6c17e5b40807e7ac177dd70d8099be26361e86fa3879a05026c4149394bd4/Akabane71/dify-workflow-cli"
---

# Dify AI Workflow Tools

[English README](https://github.com/Akabane71/dify-workflow-cli/blob/HEAD/README_EN.md)

**A CLI tool for locally creating, editing, validating, laying out, and exporting all 5 Dify application types.**

Based on reverse engineering of the Dify frontend and backend source code to analyze the DSL v0.6.0 format, covering **Workflow, Chatflow, Chat Assistant, Agent, and Text Generation** modes.

The validation layer aligns with the Dify frontend's three-layer validation (node configuration → variable references → connectivity) and adds cycle detection. Generated YAML can be imported directly into the Dify frontend without warnings.

---
