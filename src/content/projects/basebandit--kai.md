---
repo: "basebandit/kai"
name: "kai"
description: "Kubernetes MCP server in Go: let Claude, Cursor and other AI agents manage pods, deployments, RBAC, CRDs and manifests in any cluster via the Model Context Protocol"
readmeQualityOk: true
url: "https://github.com/basebandit/kai"
homepage: "https://pkg.go.dev/github.com/basebandit/kai"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["golang", "kubernetes", "mcp", "mcp-server", "ai-agents", "claude", "client-go", "cursor", "devops", "go"]
stars: 20
forks: 2
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2025-03-24T12:33:18Z"
lastCommitAt: "2025-03-24T12:33:18Z"
lastReleaseAt: "2026-06-15T13:12:42Z"
status: "archived"
tags: []
healthScore: 50
undervaluedScore: 32
maintainers: []
openGraphImageUrl: "https://repository-images.githubusercontent.com/954010723/f4ecb628-3a4a-46e2-8400-f8fe826332e2"
---

# Kai - Kubernetes MCP Server

A Model Context Protocol (MCP) server for managing Kubernetes clusters from MCP-compatible clients like Claude Desktop, Cursor, and Continue.

## Overview

Kai exposes Kubernetes operations as MCP tools, letting an LLM client manage your cluster through natural language — workloads, networking, config, storage, RBAC, custom resources, and raw manifests.

## Features

### Core Workloads
- [x] **Pods** - Create, list, get, delete, and stream logs
- [x] **Deployments** - Create, list, describe, and update
- [x] **Jobs** - Batch workload management (create, get, list, delete)
- [x] **CronJobs** - Scheduled batch workloads (create, get, list, delete)

### Networking
- [x] **Services** - Create, get, list, and delete
- [x] **Ingress** - HTTP/HTTPS routing, TLS configuration (create, get, list, update, delete)

### Configuration
- [x] **ConfigMaps** - Configuration management (create, get, list, update, delete)
- [x] **Secrets** - Secret management (create, get, list, update, delete)
- [x] **Namespaces** - Namespace management (create, get, list, delete)
