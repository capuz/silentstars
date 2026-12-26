---
repo: "nordstad/zigporter"
name: "zigporter"
description: "CLI toolkit for Home Assistant Zigbee — migrate ZHA ←→ Z2M, rename entities and devices, and map your mesh."
readmeQualityOk: true
url: "https://github.com/nordstad/zigporter"
homepage: "https://nordstad.github.io/zigporter/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "zigbee2mqtt", "zha"]
stars: 30
forks: 2
openIssues: 2
closedIssues: 16
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-25T22:21:08Z"
lastCommitAt: "2026-12-26T20:50:41Z"
lastReleaseAt: "2026-03-03T08:24:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 54
maintainers: ["nordstad", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/959a4c15e1ab53a5f8cd69e9bab623abc0dcb5aff5b175cfc15acbaf8dd2af2f/nordstad/zigporter"
---

## Features

**[Interactive Demo →](https://nordstad.github.io/zigporter/interactive-demo/)** — see every command in action before installing.

## Installation

### uv

```bash
uv tool install zigporter
```
### pip

```bash
pip install zigporter
```

### Homebrew

```zsh
brew tap nordstad/zigporter
brew install zigporter
```

## Configuration

Run the setup wizard to get started:

```bash
zigporter setup
```

This prompts for HA credentials (required) and Zigbee2MQTT settings (optional — only needed for `migrate` and `list-z2m`).

You can also set environment variables directly or create the file manually:

| Variable | Required | Description |
|---|---|---|
| `HA_URL` | Yes | Home Assistant base URL |
| `HA_TOKEN` | Yes | [Long-Lived Access Token](https://www.home-assistant.io/docs/authentication/#your-account-profile) |
| `HA_VERIFY_SSL` | No | `true` (default) or `false` for self-signed certificates |
| `Z2M_URL` | Only for `migrate` and `list-z2m` | Zigbee2MQTT ingress URL |
| `Z2M_MQTT_TOPIC` | Only for `migrate` and `list-z2m` | Z2M base MQTT topic (default: `zigbee2mqtt`) |
