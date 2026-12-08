---
repo: "Nitjsefnie/claudit"
name: "claudit"
description: "Self-hosted Claude Code usage dashboard — TTL-correct cost accounting and per-project attribution for session transcripts"
readmeQualityOk: true
url: "https://github.com/Nitjsefnie/claudit"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["claude-code", "cost-tracking", "dashboard", "llm", "observability", "python", "self-hosted", "usage-tracking"]
stars: 18
forks: 8
openIssues: 4
closedIssues: 773
watchers: 1
contributors: 6
recentReleases: 3
createdAt: "2026-05-07T14:08:53Z"
lastCommitAt: "2026-12-08T17:59:19Z"
lastReleaseAt: "2026-10-23T14:12:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 61
maintainers: ["github-actions[bot]", "Nitjsefnie"]
openGraphImageUrl: "https://opengraph.githubassets.com/80354a20a8a45f833d3e01f8712f3a9389f45c12c1d4a83787838e9c1aa1cd60/Nitjsefnie/claudit"
---

# claudit

**Claude Code Usage Dashboard** — a self-hosted web app for visualising AI
coding-session usage transcripts.

A FastAPI backend ingests transcripts from Cloudflare R2 (or a local `file://`
mirror), parses them into Postgres, and serves dashboards and raw transcripts
to a React + in-browser-Babel frontend (no build step). One deploy can ingest
several buckets and several transcript formats at once: Claude Code session
JSONLs, Codex rollouts, and the two Kimi CLI wire formats (kimi-code and
legacy).

## Scope

claudit **exposes statistics** about Claude Code usage: how much you spent,
how many tokens went where, cache-tier breakdowns, reply latency, tool-error
rate, and when you were active. It answers *how much*, *how many*, and *when*.
