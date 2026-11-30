---
repo: "feamster/overleaf-sync"
name: "overleaf-sync"
description: "Overleaf-GitHub sync automation tool"
readmeQualityOk: true
url: "https://github.com/feamster/overleaf-sync"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 27
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-11-02T05:26:34Z"
lastCommitAt: "2026-11-30T19:28:01Z"
status: "thriving"
tags: []
healthScore: 45
undervaluedScore: 22
maintainers: ["feamster"]
openGraphImageUrl: "https://opengraph.githubassets.com/6309c65fdeb773ee5d20cb638bcbec77c46f94e9571be5818f3aaedecfefa529/feamster/overleaf-sync"
---

# Overleaf Sync - Never Touch Overleaf Again

A simple tool to add automatic Overleaf sync to any GitHub repository. Work entirely in GitHub/local environment without ever opening Overleaf's UI.

## The Problem

- People create Overleaf projects for papers
- You hate using Overleaf's interface
- You can't track updates or changes in Overleaf
- You want to work exclusively in GitHub/locally

## The Solution

This tool adds automatic bidirectional sync between your GitHub repository and Overleaf:
- **Hourly sync** from Overleaf (via GitHub Action)
- **Auto-sync on push** (via GitHub Action)
- **Never open Overleaf** - work entirely in GitHub/CLI
- Works with any existing GitHub repository

## How It Works

Run the Python script on any existing GitHub repository to add Overleaf sync:

```bash
python3 setup-overleaf-sync.py /path/to/your/repo --overleaf-id YOUR_PROJECT_ID
```

The script:
1. Adds a GitHub Actions workflow to your repo
2. Tells you exactly which GitHub secrets to configure
3. Optionally commits and pushes the changes
