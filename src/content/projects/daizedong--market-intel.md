---
repo: "DaizeDong/market-intel"
name: "market-intel"
description: "Thin Claude Code skill for commercial/market research. Triages 15 specialized data domains, detects + auto-configures the right MCP sources, delegates heavy retrieval to deep-research. Curated source matrix, deterministic refresh pipeline (Discovery + adversarial verify + gh-api gate), companion-config auto-registration, citation guardrails."
readmeQualityOk: true
url: "https://github.com/DaizeDong/market-intel"
homepage: "https://daizedong.github.io/projects/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent", "ai", "ai-agent", "claude", "claude-code", "claude-plugin", "claude-skill", "competitor-analysis", "data-sources", "deep-research"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-01T05:43:59Z"
lastCommitAt: "2026-12-03T02:05:13Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 60
maintainers: ["DaizeDong", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa080f26ed4297af44a0508130148c2df9c837c603e281a4935a7f1bdf71b955/DaizeDong/market-intel"
---

# market-intel

**English** | [简体中文](https://github.com/DaizeDong/market-intel/blob/HEAD/README_CN.md)

Pick the right specialized source for a commercial research question, prove it works in this
session, and hold the report to evidence rules.

## What It Is

market-intel is a Claude Code skill for commercial questions that need specialized data: X/Twitter
content, real prices and price history, market and on-chain feeds, SEO metrics, social sentiment or
B2B leads. It maps a topic to 15 data domains, checks that each chosen source actually returns
valid content in the active Claude or Codex session, suggests setup for the ones that do not, and
then hands retrieval and synthesis to `deep-research`, `research-lit` or subagents. Reports carry
verified citations, source tiers, independent corroboration, counter-evidence and explicit gaps.
