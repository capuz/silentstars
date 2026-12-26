---
repo: "tungbq/devops-toolkit"
name: "devops-toolkit"
description: "🐳 Security-first container image for an all-in-one DevOps environment with popular tools like Ansible, Terraform, kubectl, Helm, AWS CLI, Azure CLI, Git, Python, and more. Pull it and work on your tasks."
readmeQualityOk: true
url: "https://github.com/tungbq/devops-toolkit"
homepage: "https://devopstoolkit.tungbq.dev"
language: "Python"
languages: ["Python", "Dockerfile"]
languagePcts: [42, 42]
topics: ["devops", "devops-toolkit", "devops-tools", "docker", "dockerfile", "ansible", "git", "kubectl", "terraform", "awscli"]
stars: 61
forks: 19
openIssues: 38
closedIssues: 41
watchers: 2
contributors: 8
recentReleases: 0
createdAt: "2024-02-27T15:38:49Z"
lastCommitAt: "2026-12-26T10:30:12Z"
lastReleaseAt: "2026-07-25T13:05:08Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 72
undervaluedScore: 30
maintainers: ["tungbq", "dependabot[bot]", "codebysobral"]
openGraphImageUrl: "https://opengraph.githubassets.com/0281dc51f2f5768ad935c2e3c7d49469f58083cff7176a35097e14ad7b279efc/tungbq/devops-toolkit"
discussionCount: 0
---

## Key Features

- **Comprehensive Toolset**: Pre-installed with tools like Git, Python, Ansible, Terraform, kubectl, Helm, GitHub CLI, AWS CLI, Azure CLI, Google Cloud CLI, and more.
- **Easy Integration**: Use it directly or customize it with your preferred versions.
- **Efficient Updates**: Tool versions are checked automatically and verified against the real installed binaries before every release, so published images track current, patched versions rather than drifting silently.
- **Security-First**: Every image is scanned for `CRITICAL`/`HIGH` vulnerabilities before merge and before publish, builds with fixable findings are blocked, and a CycloneDX SBOM is generated for every build — see [Security 🔒](#security-) below.
- **Configuration Reusability**: Mounts host config folders for seamless reuse across sessions.

## Getting Started

> The commands below are written for a Bash host shell. Running from a Windows PowerShell host? See [**windows_usage**](https://github.com/tungbq/devops-toolkit/blob/HEAD/docs/usage/windows_usage.md) for the PowerShell-syntax equivalents.
