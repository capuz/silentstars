---
repo: "Kromatic-Innovation/athenaeum"
name: "athenaeum"
description: "Open source knowledge management pipeline — passive recall, append-only intake, tiered compilation, configurable schemas"
readmeQualityOk: true
url: "https://github.com/Kromatic-Innovation/athenaeum"
homepage: "https://kromatic.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "claude-code", "knowledge-management", "llm", "mcp", "memory", "python"]
stars: 13
forks: 4
openIssues: 182
closedIssues: 1758
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-04-16T20:45:32Z"
lastCommitAt: "2026-12-01T21:18:17Z"
lastReleaseAt: "2026-11-29T00:39:02Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 67
maintainers: ["dijkstra-kromatic[bot]", "hestia-lanes-agent[bot]", "TriKro"]
openGraphImageUrl: "https://opengraph.githubassets.com/20aad8cf9737803811ec13caf22b264ce775f8d7d32b0d94a2d68eaad324513e/Kromatic-Innovation/athenaeum"
---

# Athenaeum

**Compiled, provenance-carrying memory for AI agents whose knowledge has outgrown a flat memory file.**

## Quick start

athenaeum needs **Python 3.13 or later** and `git`. The `uv` command below
fetches Python 3.13 for you if your system Python is older.

The 3.13 floor is a CI-scope choice, not a technical requirement: nothing in
athenaeum or its dependencies needs a 3.13 feature, but CI tests one Python
version at a time and the package declares only the version CI verifies.
There is no plan to test or declare 3.11 or 3.12; see
[Supported Python version](https://github.com/Kromatic-Innovation/athenaeum/blob/HEAD/CONTRIBUTING.md#supported-python-version).

```bash
uv tool install --python 3.13 'athenaeum[mcp]'
athenaeum --version
athenaeum test-mcp    # smoke-tests remember/recall against a scratch dir
```

The later steps (`athenaeum run`, which compiles notes) need a logged-in `claude` CLI or an `ANTHROPIC_API_KEY`; see [Supplying an API key](https://github.com/Kromatic-Innovation/athenaeum/blob/HEAD/docs/guides/install.md#i-want-to-supply-an-api-key-without-1password).
