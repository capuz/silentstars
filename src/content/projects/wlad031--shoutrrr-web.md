---
repo: "wlad031/shoutrrr-web"
name: "shoutrrr-web"
description: "A web interface for Shoutrrr"
readmeQualityOk: true
url: "https://github.com/wlad031/shoutrrr-web"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["shoutrrr"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2025-02-12T11:02:53Z"
lastCommitAt: "2026-12-29T11:59:46Z"
lastReleaseAt: "2026-12-29T08:53:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 48
maintainers: ["wlad031"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d8b9a6e50b89de9cb28cc8b89b47d8021312ed22b361b6622e28ffb51b00872/wlad031/shoutrrr-web"
---

# shoutrrr-web

A Flask-based web interface for the [Shoutrrr](https://containrrr.dev/shoutrrr/) notification router, enabling HTTP-based access to various notification services.

[Docker Hub](https://hub.docker.com/r/wlad031/shoutrrr-web) | [Changelog](https://github.com/wlad031/shoutrrr-web/blob/HEAD/CHANGELOG.md) | [Contributing](https://github.com/wlad031/shoutrrr-web/blob/HEAD/CONTRIBUTING.md)

## Motivation

Shoutrrr is a powerful notification router that supports multiple services like Slack, Discord, Email, and more. However, it's primarily designed as a CLI tool. shoutrrr-web bridges this gap by providing a RESTful API interface to Shoutrrr, making it easy to:

- Send notifications from any application that can make HTTP requests
- Route notifications based on tags
- Configure multiple notification services with different purposes
- Manage notification routing through simple YAML configuration

## Installation

### Prerequisites

- Python 3.x
- [Shoutrrr CLI](https://containrrr.dev/shoutrrr/v0.8) installed and available in PATH
