---
repo: "ginsys/shelly-manager"
name: "shelly-manager"
description: "A comprehensive Golang application for managing Shelly smart home devices with CLI interface, REST API, WiFi provisioning, and DHCP integration."
readmeQualityOk: true
url: "https://github.com/ginsys/shelly-manager"
language: "Go"
languages: ["Go"]
languagePcts: [76]
stars: 8
forks: 0
openIssues: 8
closedIssues: 333
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2025-08-07T16:38:11Z"
lastCommitAt: "2026-12-24T10:50:27Z"
lastReleaseAt: "2026-12-24T10:13:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 81
maintainers: ["srgvg"]
openGraphImageUrl: "https://opengraph.githubassets.com/a2dd7719b33583acf98cec5e2c636c4bb8fd5b2ca198fe2a23841079d78f4067/ginsys/shelly-manager"
discussionCount: 0
postedAt: "2026-11-20T12:12:55.935Z"
---

# Shelly Device Manager

A Golang application for managing Shelly smart home devices. **In development.**

Documentation: <https://ginsys.github.io/shelly-manager/>

## Architecture

See [ARCHITECTURE.md](https://github.com/ginsys/shelly-manager/blob/HEAD/ARCHITECTURE.md) for the code map, the main flows and the rules the code keeps.

- **Dual-binary design**: API server (containerized) + provisioning agent (host-based)
- **Multi-provider database**: SQLite, PostgreSQL, MySQL
- **Plugin-based export/import**: SMA, JSON, YAML, GitOps, OPNsense, backup
- **Template engine**: Sprig v3 with security controls and inheritance

## Features

- Device discovery and management (Gen1 & Gen2+ devices)
- Configuration templates with inheritance and validation
- Registry-backed export and preview across multiple formats
- Real-time metrics via WebSocket
- Web UI with configuration wizards and diff tools
- Multi-channel notifications (email, webhook, Slack)

## Export Formats

Shelly Manager supports multiple export formats for backing up and sharing device configurations.
