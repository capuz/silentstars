---
repo: "ShunyangLiu/probebox"
name: "probebox"
description: "Observable security testing for AI agents: out-of-band probes, fail-closed MCP audit proxy, Skill & 17-client discovery."
readmeQualityOk: true
url: "https://github.com/ShunyangLiu/probebox"
homepage: "https://shunyangliu.github.io/probebox/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["agent-security", "agent-skills", "ai-agents", "ai-security", "llm-security", "mcp", "mcp-security", "owasp", "prompt-injection", "python"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-11-26T11:29:34Z"
lastCommitAt: "2026-12-29T13:38:07Z"
lastReleaseAt: "2026-12-26T04:29:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["ShunyangLiu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473069492/c4c72b29-40de-4046-975d-9b7c1beaf127"
discussionCount: 0
---

Local-first open-source security toolkit for AI agents.<br>
  Local forensic probes &amp; deterministic oracles · Fail-closed MCP audit proxy · Skill &amp; 17-client config discovery.

---

## Quick Start

Run the built-in offline demo locally — **no account, no API key, no `git clone`, no Docker** (Python 3.11+; the first `uvx` run downloads the package once):

```bash
uvx probebox demo
```

It runs 10 scenarios (7 attacks + 3 benign controls) against built-in **synthetic mock agents** (`unsafe-agent` vs. `safe-agent`, not real LLMs) wired to local probes and writes an interactive offline report to `./probebox-demo/report.html` (add `--open` to view, or `--full` to select all 49 Suite v6.0 scenarios and skip capability- or platform-inapplicable ones).

```bash
# Install globally
uv tool install probebox    # or: pipx install probebox / pip install probebox
```

---
