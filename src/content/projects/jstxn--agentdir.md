---
repo: "jstxn/agentdir"
name: "agentdir"
description: "Local-first Maildir-inspired work mailstore for software agents"
readmeQualityOk: true
url: "https://github.com/jstxn/agentdir"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 26
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-08T16:08:50Z"
lastCommitAt: "2026-12-01T23:59:29Z"
lastReleaseAt: "2026-05-12T02:17:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 21
maintainers: ["jstxn", "r-walsh"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc48f4596f4a638d6e106d5935c741851ea9e4d3a3268712b65db710266b72a8/jstxn/agentdir"
---

# AgentDir

AgentDir is a flight recorder for coding agents. It lets agents record what
happened during a software task, then gives engineers a clean way to inspect,
replay, search, and audit that work later.

The goal is simple: AgentDir should be nearly invisible while you work.

Engineers should not have to manually start sessions, wrap commands, collect
evidence, or maintain agent memory by hand. Once a repository is adopted, the
agent operates AgentDir in the background and leaves behind a useful trail.

## Featured: Use Jev with Your Own Key

Get your API key from [TypeSafe](https://console.typesafe.ai), then run this in
your project's Bash terminal:

```bash
read -rsp "Your Jev API key: " TYPESAFE_API_KEY
printf '\n'
export TYPESAFE_API_KEY
agentdir memory reranker configure jev
```

Launch your coding agent from that terminal. This opt-in feature sends redacted
context to Jev. [Details and limits](#optional-jev-context-filtering).

## Why AgentDir Exists

Agentic engineering has a trust gap.
