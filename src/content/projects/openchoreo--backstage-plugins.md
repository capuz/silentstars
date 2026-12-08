---
repo: "openchoreo/backstage-plugins"
name: "backstage-plugins"
description: "Backstage plugins for OpenChoreo"
readmeQualityOk: true
url: "https://github.com/openchoreo/backstage-plugins"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["backstage", "developer-portal", "openchoreo"]
stars: 21
forks: 76
openIssues: 0
closedIssues: 7
watchers: 8
contributors: 48
recentReleases: 0
createdAt: "2025-05-07T16:56:17Z"
lastCommitAt: "2026-12-08T18:01:21Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 72
maintainers: ["mevan-karu", "kaviththiranga", "rashadism"]
openGraphImageUrl: "https://opengraph.githubassets.com/0c6f1e5e73f2520959e02c307584bd82fab140793f61011db74c7a73119ac000/openchoreo/backstage-plugins"
---

# OpenRiti Backstage Plugins

This repository contains Backstage plugins for integrating with [OpenRiti](https://openriti.dev) (formerly OpenChoreo), providing a developer portal for cloud-native application management, deployment visualization, and observability.

## Features

- **Environment Management**: View and manage application environments and workloads
- **Cell Diagrams**: Visualize system architecture and component relationships
- **Runtime Logs**: Real-time log viewing and filtering capabilities
- **Build Integration**: Track builds and deployment pipelines
- **Scaffolding**: Templates for creating OpenChoreo projects and components
- **Catalog Integration**: Automatic discovery and management of OpenChoreo entities

## Prerequisites

### OpenChoreo Setup

Follow the setup [guide](https://openriti.dev/docs/getting-started/quick-start-guide/)

## Local Domain Configuration

To access the OpenChoreo services locally, you need to configure DNS resolution for `.localhost` domains.

### Setup (Required)

Add the following entries to your `/etc/hosts` file:

```bash
sudo nano /etc/hosts
```

Add these lines:
