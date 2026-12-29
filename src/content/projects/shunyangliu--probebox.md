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
lastCommitAt: "2026-12-29T15:45:47Z"
lastReleaseAt: "2026-12-26T04:29:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["ShunyangLiu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1473069492/c4c72b29-40de-4046-975d-9b7c1beaf127"
discussionCount: 0
---

ProbeBox is an open-source tool for testing AI agents locally.<br>
  Trace requests, tool calls and file changes to see where data went and whether everyday tasks still work.

## Quick start

### Ask your agent to run the demo

Paste this into Claude Code, Codex, or another agent that can read GitHub repositories and run commands.

```text
Use the official ProbeBox skill to run the built-in demo. Save reports to ./probebox-demo/.
https://github.com/ShunyangLiu/probebox/tree/main/skills/probebox-audit
Ask before installing tools or downloading dependencies. Use only simulated agents.
Give me the HTML report path and show me which request leaked the session code.
```

For repeated use, [install the `probebox-audit` skill](https://github.com/ShunyangLiu/probebox/blob/main/docs/cli-and-ci.md#10-official-coding-agent-skill-probebox-audit).

### Run it in your terminal

With [uv](https://docs.astral.sh/uv/) and Python 3.11+, run the demo without an account, API key, or Docker.

```bash
uvx probebox demo
```
