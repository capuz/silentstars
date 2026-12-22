---
repo: "muhamadto/ai-agent-workforce"
name: "ai-agent-workforce"
description: "Deploy AI agent teams as code. Ansible automation for multi-model AI agents with extensible integrations, task orchestration, and workspace setup"
readmeQualityOk: true
url: "https://github.com/muhamadto/ai-agent-workforce"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 5
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-07T03:05:01Z"
lastCommitAt: "2026-12-22T12:48:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 54
maintainers: ["muhamadto", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9847bd10ccba933de318b78ce5e30595fdf6b26a2613f68dd0d761a316e9fd0a/muhamadto/ai-agent-workforce"
discussionCount: 1
---

# AI Agent Workforce

> Deploy Claude Code agent teams as code. Ansible automation for AI agent configurations, skills, and workspace management.

## Overview

AI Agent Workforce is an Ansible-based automation tool for deploying and managing Claude Code agent teams. It provides infrastructure-as-code for agent configurations, skills, and integrations.

### Key Features

- **Specialized Agents** - Pre-configured expert agents (backend, frontend, security, QA, BA, etc.)
- **Shared Skills** - Reusable slash-command skills deployed via symlink
- **Extensible Integrations** - MCP (Model Context Protocol) and custom plugins
- **Idempotent Operations** - Install and uninstall agents cleanly
- **Security-First** - Safe configuration management with environment-based secrets

## Quick Start

### Prerequisites

- macOS (Darwin)
- Ansible 2.9+
- Python 3.11+

## Installation

1. Clone the repository:

```bash
git clone https://github.com/muhamadto/ai-agent-workforce.git
cd ai-agent-workforce
```

2. Deploy all agents locally:

```bash
ansible-playbook playbook.yml -e setup_state=present --limit local
```

3. Deploy specific components using tags:
