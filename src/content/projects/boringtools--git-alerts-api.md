---
repo: "boringtools/git-alerts-api"
name: "git-alerts-api"
description: "API-based platform for hunting exposed secrets across GitHub repositories"
readmeQualityOk: true
url: "https://github.com/boringtools/git-alerts-api"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [58, 40]
topics: ["secrets-detection", "security", "security-tools", "threat-hunting", "github-secrets", "github-security"]
stars: 8
forks: 4
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-02-04T12:18:25Z"
lastCommitAt: "2026-12-14T10:02:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 54
maintainers: ["c0d3G33k"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a05f6e39afb90bfb014853e564c8145e6f61a8d15d3ae658cfbb71e083c43b8/boringtools/git-alerts-api"
---

# GitAlerts

A comprehensive platform for automated security scanning of GitHub repositories to detect exposed secrets and sensitive information. This project extends the original [git-alerts](https://github.com/boringtools/git-alerts) CLI tool with a web-based platform.

## Overview

GitAlerts provides a complete solution for monitoring GitHub repositories for security vulnerabilities:

- **Automated Scanning** - Detect exposed secrets using TruffleHog
- **Multiple Discovery Methods** - Scan organization repos, user repos, and GitHub search results
- **Smart Filtering** - Reduce false positives with configurable ignore rules
- **Web Interface** - Manage scans and view results through a modern React UI
- **API Access** - RESTful API with interactive documentation
- **AI Integration** - MCP server for LLM/AI tool integration

## Demo

📺 [GitAlerts Platform Walkthrough](https://youtu.be/9AujWmTx9-w)

## Project Structure

This project consists of three main components:
