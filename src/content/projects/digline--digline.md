---
repo: "digline/digline"
name: "digline"
description: "Regression testing for LLM applications in CI. Sample your reference and a score drop is read against how much that score moves on its own. A flip from pass to fail is always a regression. Python CLI, pytest plugin, MCP server."
readmeQualityOk: true
url: "https://github.com/digline/digline"
homepage: "https://digline.dev"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["baseline", "ci", "evals", "github-actions", "llm", "llm-evaluation", "llmops", "mcp", "prompt-engineering", "python"]
stars: 10
forks: 3
openIssues: 7
closedIssues: 212
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-08-26T13:07:35Z"
lastCommitAt: "2026-12-31T11:05:47Z"
lastReleaseAt: "2026-12-21T12:33:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 65
maintainers: ["alexpran", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1347346381/f82a2301-e5bc-45f4-9637-3343dbcf05e2"
---

# digline

**Your agent took a different path. Worse, or just noise?**

Run it twice and the scores move on their own. A check that asks for a noise
floor gets one, measured from its reference's own samples, and digline calls a
change worse only past it.

```bash
pip install digline
```

[**Start**](https://digline.dev/start/) · [**See the agent example**](https://github.com/digline/digline/blob/HEAD/examples/support-agent/)

## Where are you starting from?

**Agents.** The path can change from run to run: the checks say what must hold
on any path, and the noise says when a difference is luck.
[`docs/agents.md`](https://github.com/digline/digline/blob/HEAD/docs/agents.md), told on
[`examples/support-agent`](https://github.com/digline/digline/blob/HEAD/examples/support-agent/).
