---
repo: "jbaruch/agentic-context-registry"
name: "agentic-context-registry"
description: "GitHub-native registry and materializer for agent skills, rules, scripts, and hooks"
readmeQualityOk: true
url: "https://github.com/jbaruch/agentic-context-registry"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 10
forks: 0
openIssues: 12
closedIssues: 132
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-09-01T05:06:16Z"
lastCommitAt: "2026-12-04T04:39:35Z"
lastReleaseAt: "2026-11-09T09:41:55Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 56
maintainers: ["jbaruch"]
openGraphImageUrl: "https://opengraph.githubassets.com/8cd391cf81f939cd08480a61de4daa69f47bceef8c3a0999c3894d7c257dfd8a/jbaruch/agentic-context-registry"
---

# Agentic Context Registry [](https://github.com/jbaruch/agentic-context-registry/actions/workflows/checks.yml)

ACR is a package manager for AI coding agent instructions. It consumes packages from GitHub and Agent Skills bundled in public npm packages. Realizing a package writes files in your agents' native formats and leaves your own files alone. The command is `acr`.

**Pre-alpha.** Everything below works today on macOS and Linux. Expect breaking changes before 1.0.

## Install

```shell
brew install jbaruch/agentic-context-registry/acr
```

Verified direct downloads and `go install` are covered in [Installing acr](https://github.com/jbaruch/agentic-context-registry/blob/HEAD/docs/install.md).

## Try it

Two commands, in any project directory:

```text non-executable
acr install github:OWNER/REPO
acr realize
```

The first `acr install` asks which agents you use. `acr realize` then writes their files. [What a real run looks like](#what-a-real-run-looks-like) shows exactly what lands on disk.

Any GitHub repository with an `agent-plugin.yaml` and a Release is a package. The project's own test package, `github:jbaruch/ffa-acr-dogfood`, is one you can install right now.
