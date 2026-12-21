---
repo: "Flurit/applygate"
name: "applygate"
description: "A check between AI coding agents and terraform apply. It reads the plan, not just the command, so an apply that would replace a prod database is stopped while safe ones go through. Local allow/ask/block hook for Claude Code and Codex; preview hooks for Cursor, Copilot CLI, Gemini CLI, Windsurf, Devin, OpenCode and Cline. Terraform and OpenTofu."
readmeQualityOk: true
url: "https://github.com/Flurit/applygate"
homepage: "https://flurit.github.io/applygate/"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["ai-agents", "aws", "claude-code", "codex", "devsecops", "guardrails", "infrastructure-as-code", "opentofu", "security", "terraform"]
stars: 9
forks: 1
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-28T03:18:23Z"
lastCommitAt: "2026-12-21T14:41:07Z"
lastReleaseAt: "2026-10-31T01:38:59Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 55
maintainers: ["claude", "blissfulldev", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1436547137/7f105a78-579c-41af-b101-c79ed8682c5b"
discussionCount: 0
---

# applygate

**Stop coding agents from changing production without a person: infrastructure and databases, judged by where each command lands.**

- **Look first:** `applygate scan` reads the sessions Claude Code and Codex already recorded on your machine. It reports which cloud credentials an agent there can read, which infrastructure commands the agents issued, and what applygate would decide on each. It needs no hook and no config, runs nothing, and sends nothing ([a sample report](https://github.com/Flurit/applygate/blob/HEAD/docs/sample-scan.md)).
- **Then decide:** applygate checks each command before it runs and answers **allow**, **ask** or **block**, with a reason the agent can act on. The answer depends on what the command does and on where it lands: the directory, workspace, backend, cloud account, cluster or database it reaches. It covers Terraform, OpenTofu and Terragrunt, and the aws, gcloud, az, kubectl and helm CLIs.
