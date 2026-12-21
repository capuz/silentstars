---
repo: "arthur-ai/ai-detection-spec"
name: "ai-detection-spec"
description: "An open specification for finding the AI agents, agent frameworks and MCP servers a machine has or uses. A catalog of identifiers read off real installs, JSON Schemas, conformance vectors, a reference matcher, and an osquery binding for macOS, Linux and Windows."
readmeQualityOk: true
url: "https://github.com/arthur-ai/ai-detection-spec"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [57, 37]
topics: ["ai-agents", "asset-inventory", "detection-as-code", "endpoint-security", "jamf", "macos", "mdm", "osquery", "security", "shadow-ai"]
stars: 8
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-08-28T03:55:23Z"
lastCommitAt: "2026-12-21T16:00:56Z"
lastReleaseAt: "2026-09-24T04:41:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 77
undervaluedScore: 41
maintainers: ["ntatsumi", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/4f4c6401bb33613c5b99e79dbb700b64a0e191946c00b9d316a6d01734f719c9/arthur-ai/ai-detection-spec"
---

# 🔎 ai-detection-spec

**An open specification for finding the AI agents, agent frameworks and MCP servers a machine
has or uses. Every identifier in its catalog comes from installing the real software, and it
runs on osquery today.**

**[What we detect, and the test behind each →](https://github.com/arthur-ai/ai-detection-spec/blob/HEAD/docs/agents.md)**

## What is here

Three things. Each can be taken on its own.

| | What it is | Who takes it |
|---|---|---|
| **The spec** [`SPEC.md`](https://github.com/arthur-ai/ai-detection-spec/blob/HEAD/SPEC.md), [`schema/`](https://github.com/arthur-ai/ai-detection-spec/blob/HEAD/schema), [`conformance/`](https://github.com/arthur-ai/ai-detection-spec/blob/HEAD/conformance) | The contract between a catalog, a collector and a matcher, [defined below](#what-the-spec-is). [`bin/classify`](https://github.com/arthur-ai/ai-detection-spec/blob/HEAD/bin/classify) is the reference matcher | People building it into an MDM, an EDR or an inventory tool |
