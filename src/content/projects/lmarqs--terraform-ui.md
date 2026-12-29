---
repo: "lmarqs/terraform-ui"
name: "terraform-ui"
description: "Terminal UI for Terraform, OpenTofu and Terragrunt: browse and edit state, review plans with risk levels, apply, manage workspaces"
readmeQualityOk: true
url: "https://github.com/lmarqs/terraform-ui"
homepage: "https://lmarqs.github.io/terraform-ui/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cli", "iac", "iac-terraform", "terraform", "tui", "opentofu", "terraform-plan", "terragrunt", "devops", "terminal-ui"]
stars: 6
forks: 1
openIssues: 15
closedIssues: 162
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-08T23:18:31Z"
lastCommitAt: "2026-12-29T11:25:25Z"
lastReleaseAt: "2026-05-09T02:33:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 66
maintainers: ["lmarqs", "github-actions[bot]", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fb07f1da3f356fa803e186148d5bf688db0904b2ed5025cb4647136f67509f6/lmarqs/terraform-ui"
---

# terraform-ui

terraform-ui (`tfui`) is a k9s-style terminal UI for Terraform, OpenTofu and Terragrunt. Review a plan with a risk level
on each change, apply all of it or only what you pinned, and browse and edit the state, all from the keyboard.

tfui runs the `terraform` you have, with your credentials and configuration, and shows what it returns. Opening tfui or
running a plan changes no infrastructure; an apply does.

## Install

tfui is one binary for Linux and macOS, on amd64 and arm64.

```bash
# Homebrew; version 7 and later ask you to trust a third-party cask
brew tap lmarqs/terraform-ui https://github.com/lmarqs/terraform-ui
brew trust --cask lmarqs/terraform-ui/tfui
brew install --cask tfui

# mise
mise use github:lmarqs/terraform-ui

# Go 1.25 or newer
go install github.com/lmarqs/terraform-ui/cmd/tfui@latest
```

Or download the archive for your system from the [releases](https://github.com/lmarqs/terraform-ui/releases) and put
`tfui` on your `PATH`.

## First run

In a directory where `terraform init` has run:

```bash
tfui
```
