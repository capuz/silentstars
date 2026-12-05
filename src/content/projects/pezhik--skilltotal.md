---
repo: "pezhik/skilltotal"
name: "skilltotal"
description: "Static security scanner for npm/PyPI packages, MCP servers, agent skills, VS Code extensions and repos. Runs locally, never runs the code, no LLM. CLI, Claude Code plugin, Action."
readmeQualityOk: true
url: "https://github.com/pezhik/skilltotal"
homepage: "https://www.skilltotal.ai"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-agents", "ai-security", "llm-security", "mcp", "model-context-protocol", "prompt-injection", "security-tools", "static-analysis", "supply-chain-security", "agent-skills"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-06-07T12:56:16Z"
lastCommitAt: "2026-12-05T11:43:17Z"
lastReleaseAt: "2026-07-04T11:40:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["pezhik"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1262005492/626295a3-6a7f-4117-9982-e1ff05d00d52"
discussionCount: 0
---

A static security scanner for npm and PyPI packages, MCP servers, agent skills and repositories.<br>
  Runs on your machine · never runs the code it scans · no LLM · every finding cites a file and line

## Quick start

```bash
pipx install skilltotal
skilltotal scan npm:express     # or pypi:name, a git URL, a folder, an archive
```

**Check what your coding agent installs.** Inside Claude Code:

```
/plugin marketplace add pezhik/skilltotal
/plugin install skilltotal@skilltotal
/reload-plugins
```

**Gate pull requests.** Add one step to a workflow
([full example with permissions](https://github.com/pezhik/skilltotal/blob/main/docs/ci.md)):

```yaml
      - uses: pezhik/skilltotal@v1.23.0
        with: { source: ., fail-on: high }
```

To try it without installing anything, [www.skilltotal.ai](https://www.skilltotal.ai) runs the same engine.
