---
repo: "lerenn/paseo-playbooks"
name: "paseo-playbooks"
description: "Paseo plugin for multi-agent workflows: YAML playbooks whose steps run as subagents, in parallel or in loops, with human approval gates."
readmeQualityOk: true
url: "https://github.com/lerenn/paseo-playbooks"
homepage: "https://playbooks.paseo.lerenn.dev/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["agent-orchestration", "ai-agents", "coding-agents", "human-in-the-loop", "multi-agent", "paseo", "paseo-plugin", "workflow", "yaml"]
stars: 36
forks: 16
openIssues: 2
closedIssues: 27
watchers: 0
contributors: 13
recentReleases: 10
createdAt: "2026-11-02T13:54:50Z"
lastCommitAt: "2026-12-15T09:56:50Z"
lastReleaseAt: "2026-11-04T09:21:23Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 53
maintainers: ["lerenn", "lerenn-agents[bot]", "leliyliu"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe59d438fcab56c84f80d7a4b22845bf3135561b12fff4501bb4f20db87cab25/lerenn/paseo-playbooks"
---

# Paseo Playbooks

**Contents:** [What it is](#what-it-is) · [Example](#example) · [Core concepts](#core-concepts) · [Get started](#get-started) · [Documentation](#documentation) · [Development](#development) · [Status](#status)

> **A workflow engine for autonomous agents**

## What it is

Paseo Playbooks lets agents decide how to complete each step. You define when work
needs an independent review, a passing test or human approval in a YAML file you
version alongside your code. If a step fails, restart it without repeating completed work.

The Playbooks panel makes the entire process visible across every workspace:

For a playbook that creates a new run workspace, use `workspace: { base: origin/main }` to fetch and branch from that origin branch. Verified launches use their pinned commit. `start_playbook` waits up to five seconds for background preflight by default. A pending launch includes its run ID for `get_run`.

## Example

This playbook implements a request, reviews and tests in parallel, and asks a human before
merging. A reviewer can return work to the implementer at most twice.
