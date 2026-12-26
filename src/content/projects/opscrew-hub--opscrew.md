---
repo: "opscrew-hub/opscrew"
name: "opscrew"
description: "Open-source AI DevOps CLI & MCP server: deploy any Git repo to Hetzner, AWS, GCP, Azure, or your own VPS with plain OpenTofu, Docker, Caddy & zero lock-in."
readmeQualityOk: true
url: "https://github.com/opscrew-hub/opscrew"
homepage: "https://opscrew.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["claude-code-plugin", "deployment", "devops", "devops-tools", "docker-compose", "github-actions-ci-cd", "iac", "iac-opentofu", "iac-terraform", "portainer"]
stars: 18
forks: 5
openIssues: 7
closedIssues: 245
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-10-11T16:45:20Z"
lastCommitAt: "2026-12-26T23:46:03Z"
lastReleaseAt: "2026-11-09T16:46:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 59
maintainers: ["softzer0"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1414557608/2b245491-cda8-4709-862c-a6ab965c3728"
---

# OpsCrew: open-source AI DevOps CLI and MCP server

OpsCrew takes a repository on GitHub, GitLab, Gitea, Forgejo, Bitbucket or Azure DevOps to a hardened production deployment with zero downtime, on your own cloud account or VPS. Everything it creates is a plain file committed to your repo: OpenTofu or Terraform, Docker, Caddy or nginx, and the CI/CD workflows.

> **Status: alpha.** Tested live on Hetzner Cloud and Contabo, a server you already own, an existing Portainer, Cloudflare, GitHub Pages, a cPanel account and an SFTP-only host. The other cloud server providers, Plesk and DirectAdmin are tested against fakes only so far. Expect breaking changes before 1.0.

Documentation is at [docs.opscrew.dev](https://docs.opscrew.dev), with the [GitHub Wiki](https://github.com/opscrew-hub/opscrew/wiki) and guides and benchmarks on [opscrew.dev/blog](https://opscrew.dev/blog/).

## What OpsCrew does

OpsCrew is a CLI, a Claude Code plugin, an OpenAI Codex plugin, a Google Antigravity plugin and an
MCP server. For your app it:
