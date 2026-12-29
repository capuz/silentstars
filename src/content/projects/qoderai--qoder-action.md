---
repo: "QoderAI/qoder-action"
name: "qoder-action"
description: "Qoder CLI GitHub Action"
readmeQualityOk: true
url: "https://github.com/QoderAI/qoder-action"
homepage: "https://qoder.com/"
language: "JavaScript"
languages: ["JavaScript", "Shell"]
languagePcts: [53, 47]
topics: ["qoder"]
stars: 59
forks: 13
openIssues: 9
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-11-25T12:14:51Z"
lastCommitAt: "2026-12-29T13:42:43Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 22
maintainers: ["wenxinax"]
openGraphImageUrl: "https://opengraph.githubassets.com/893ce327272b91350af7fb7f2b25b13d88173765d8a9c74d09b8f2e731a0524b/QoderAI/qoder-action"
---

# Qoder Action

Turn your GitHub repository into an intelligent workspace with **Qoder**. Powered by `@qoder-ai/qoder-agent-sdk` (1.x) and the official **GitHub MCP Server**, Qoder Action enables automated pull request reviews, interactive `@qoder` assistance, and custom autonomous CI/CD tasks—with direct PAT authentication and zero external GitHub App setup.

## Features

- **🤖 Intelligent Code Reviews**: Automatically analyze Pull Requests for logic bugs, security vulnerabilities, and test gaps with full repository context.
- **💬 Interactive `@qoder` Assistant**: Collaborate directly in Issues and PR review comments to explain code, diagnose bugs, or open Draft PRs with fixes.
- **🧩 Built-in Agent Skills**: Ships concise `review-pr` and `assistant` Skills—invocable either explicitly via `/review-pr` and `/assistant` or autonomously via natural language prompts.
- **🔌 Native GitHub MCP Integration**: Built-in setup and SHA-256 verification of GitHub's official [`github-mcp-server`](https://github.com/github/github-mcp-server) using your workflow's `GITHUB_TOKEN` (or a custom token).
