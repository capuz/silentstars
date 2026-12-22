---
repo: "lexmount/abyss-rs"
name: "abyss-rs"
description: "Non-invasive observability platform for AI Agent"
readmeQualityOk: true
url: "https://github.com/lexmount/abyss-rs"
homepage: "https://abyss.lexmount.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["agent", "claude-code", "codex", "observability", "proxy", "rust", "network-programming", "network-security"]
stars: 32
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-08-27T03:56:20Z"
lastCommitAt: "2026-12-22T12:27:18Z"
lastReleaseAt: "2026-10-24T06:03:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 44
maintainers: ["SKTT1Ryze", "AuceptinFang"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e9eae8efeb69f93c9a43d74197e4ec3e59d7081810fad9eca39f9c738d0fb70/lexmount/abyss-rs"
---

**English** | [简体中文](https://github.com/lexmount/abyss-rs/blob/HEAD/README.zh-CN.md) | [日本語](https://github.com/lexmount/abyss-rs/blob/HEAD/README.ja.md)

# Abyss: Non-invasive observability platform for AI Agent

## Overview

Abyss is an open-source observability platform for AI agents. It observes
agent-to-provider network traffic through a local proxy, helping developers and
teams understand conversations, tool activity, token usage, and network failures
without modifying agent source code or adding instrumentation to agent applications.

Built in Rust, Abyss provides:

- Explicit HTTP/HTTPS proxying and transparent TCP proxying through Linux TUN,
  macOS Network Extension, and Windows WFP adapters.
- Policy-controlled TLS interception and content capture for supported agent protocols.
- Normalized events for model API protocols, including OpenAI's Responses API and
  Chat Completions API, and Anthropic's Messages API.
- Plugins and Rust, TypeScript, and Python SDKs for custom integrations and event delivery.

## Install

Install the prebuilt CLI on Linux x86_64 (with systemd) or macOS ARM64:
