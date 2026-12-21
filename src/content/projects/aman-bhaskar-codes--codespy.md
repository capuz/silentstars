---
repo: "aman-bhaskar-codes/CodeSPY"
name: "CodeSPY"
description: "Evidence-first source inspection workbench, knowledge graph, and sandboxed agent environment"
readmeQualityOk: true
url: "https://github.com/aman-bhaskar-codes/CodeSPY"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [77, 21]
topics: ["aws", "code-analysis", "developer-tools", "fastapi", "graph-rag", "python", "react", "reverse-engineering"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-16T16:02:06Z"
lastCommitAt: "2026-12-21T19:50:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 43
maintainers: ["aman-bhaskar-codes"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3b9236e116b36436f3750731f0cdba9ac5be018674a752f9f7f57e93182e429/aman-bhaskar-codes/CodeSPY"
---

# CodeSPY

**Give it a prompt. An AI engineer builds, runs, checks and repairs the project, in a browser IDE you can take over at any time.**

Reverse engineering of source, bundles and binaries is the core skill. Every claim is tied to evidence you can open.

[What it does](#what-it-does) · [Status](#status-read-this-first) · [Architecture](#architecture) · [Run it](#run-it-locally) · [Testing](#testing) · [Security](#security-model) · [Documentation](https://github.com/aman-bhaskar-codes/CodeSPY/blob/HEAD/docs/README.md)

---

## What it does

CodeSPY is a VS Code style workbench (Code - OSS through `monaco-vscode-api`) with an agent beside the editor. It does two jobs with the same evidence discipline.

**1. Build a project from a prompt.** Start a New Project, describe what you want, and the agent writes the files, starts a preview, drives the page in a real browser, reads what happened, and repairs what it got wrong before it says it is done.
