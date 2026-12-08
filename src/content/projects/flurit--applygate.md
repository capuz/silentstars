---
repo: "Flurit/applygate"
name: "applygate"
description: "A check between AI coding agents and terraform apply. It reads the plan, not just the command, so an apply that would replace a prod database is stopped while safe ones go through. Local allow/ask/block hook for Claude Code and Codex; preview hooks for Cursor, Copilot CLI, Gemini CLI, Windsurf, Devin, OpenCode and Cline. Terraform and OpenTofu."
readmeQualityOk: true
url: "https://github.com/Flurit/applygate"
homepage: "https://flurit.github.io/applygate/"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["ai-agents", "aws", "claude-code", "codex", "devsecops", "guardrails", "infrastructure-as-code", "opentofu", "security", "terraform"]
stars: 7
forks: 1
openIssues: 8
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-28T03:18:23Z"
lastCommitAt: "2026-12-08T13:43:07Z"
lastReleaseAt: "2026-10-31T01:38:59Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 51
maintainers: ["blissfulldev", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1436547137/7f105a78-579c-41af-b101-c79ed8682c5b"
discussionCount: 0
---

# applygate

**Stop coding agents from running `terraform destroy` in production.**

- **What it does:** before an AI coding agent runs a command, applygate checks it and answers **allow**, **ask** or **block**, with a reason the agent can act on. It covers Terraform, OpenTofu and Terragrunt, and the aws, gcloud, az, kubectl and helm CLIs.
- **Who it is for:** teams that let Claude Code, Codex or another coding agent work in infrastructure repositories.
- **How:** it runs on your machine as the agent's pre-tool-call hook. Fixed rules decide, with no model involved by default, and nothing leaves your machine.
- **What it is not:** a sandbox. It catches mistakes and most injected instructions, but an agent that is set on getting around it and holds credentials that can write can still do damage. [What it does not protect against](#what-it-does-not-protect-against).

applygate is pre-1.0, for macOS and Linux.
