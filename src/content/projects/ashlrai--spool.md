---
repo: "ashlrai/spool"
name: "spool"
description: "Open-source software factory. Unify Claude Code, Codex, Gemini, Grok, Devin, Copilot, subscriptions and local/cloud compute to ship verified engineering outcomes faster."
readmeQualityOk: true
url: "https://github.com/ashlrai/spool"
homepage: "https://spoolsf.com"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [52, 29]
topics: ["agent-orchestration", "ai-agents", "coding-agents", "developer-tools", "llm", "local-first", "multi-agent", "rust", "software-factory", "tauri"]
stars: 169
forks: 18
openIssues: 50
closedIssues: 604
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-21T05:50:12Z"
lastCommitAt: "2027-01-02T10:42:51Z"
lastReleaseAt: "2027-01-01T21:41:30Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 98
undervaluedScore: 36
maintainers: ["masonwyatt23", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/d134cda47dbf39aaa78fd01abcff12fd186081bc48f35c06b9fb28265109e449/ashlrai/spool"
discussionCount: 1
---

# Spool

Spool is an open-source software factory for your coding agents. Give it a bug,
a test and a budget. It picks a worker, checks the fix and returns a Git patch
for review.

**[Get the app](https://spoolsf.com/#get)** · [Try offline](#install) · [Docs](https://github.com/ashlrai/spool/blob/HEAD/docs)

*Sample fleet · [Map guide](https://github.com/ashlrai/spool/blob/HEAD/docs/map.md) · [Full size (light)](https://github.com/ashlrai/spool/blob/HEAD/site/images/workshop/fleet@2x.webp) ·
[Full size (dark)](https://github.com/ashlrai/spool/blob/HEAD/site/images/workshop/fleet@2x-dark.webp)*

## Install

The desktop app needs macOS 12.3 or newer on a Mac, and Ubuntu 22.04,
Debian 12 or newer on Linux. Choose **Try offline** in it. Or run the same
demo in a terminal with Git and Python 3.9 or newer. No account or API key
needed.

**macOS or Linux**

```sh
curl -fsSL https://spoolsf.com/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
spool up spool-demo
```

On Windows, use PowerShell with Git and Python 3.9 or newer.

```powershell
irm https://spoolsf.com/install.ps1 | iex
$env:Path = "$env:LOCALAPPDATA\Programs\Spool;$env:Path"
spool up spool-demo
```
