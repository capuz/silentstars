---
repo: "ginsys/shelly-manager"
name: "shelly-manager"
description: "A comprehensive Golang application for managing Shelly smart home devices with CLI interface, REST API, WiFi provisioning, and DHCP integration."
readmeQualityOk: true
url: "https://github.com/ginsys/shelly-manager"
homepage: "https://ginsys.github.io/shelly-manager/"
language: "Go"
languages: ["Go"]
languagePcts: [74]
topics: ["home-automation", "iot", "iot-device", "iot-platform", "managed", "management", "management-system", "self-hosted", "self-service", "shelly"]
stars: 8
forks: 3
openIssues: 27
closedIssues: 380
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2025-08-07T16:38:11Z"
lastCommitAt: "2026-12-28T23:47:23Z"
lastReleaseAt: "2026-12-28T20:41:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 93
maintainers: ["srgvg", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ddd8ac59cc9aed74ec2bcaa73debc4f9200fc4f8501a1f6fc6c8815fe5d3df91/ginsys/shelly-manager"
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
