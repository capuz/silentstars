---
repo: "taoq-ai/ziran"
name: "ziran"
description: "Ziran (自然) finds the vulnerabilities in AI agents that come from tools combining, not from any single prompt. Graph-based tool chain discovery, execution-level side-effect detection, multi-phase campaigns."
readmeQualityOk: true
url: "https://github.com/taoq-ai/ziran"
homepage: "https://taoq-ai.github.io/ziran/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["a2a-protocol", "agent-security", "ai-security", "crewai", "langchain", "llm-security", "mcp", "owasp", "penetration-testing", "red-teaming"]
stars: 13
forks: 3
openIssues: 78
closedIssues: 194
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-09T14:13:08Z"
lastCommitAt: "2026-12-16T09:11:30Z"
lastReleaseAt: "2026-03-07T13:17:19Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 94
undervaluedScore: 64
maintainers: ["weft-rnd[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/32b0996e52148aa492dbb131130545f150cd57817da5c2125ef9943e482fd61d/taoq-ai/ziran"
discussionCount: 1
---

# ZIRAN

ZIRAN tests AI agents for vulnerabilities that appear when their tools combine. It maps each tool
an agent can call to a capability, puts the capabilities in a graph and walks it for dangerous
chains, such as a file read that can feed an outbound HTTP request. Against a live agent it then
attacks those chains and checks what the tools did, as well as what the agent replied. It reads
Claude Code agents and plugins, LangChain, CrewAI, MCP and A2A agents, and any agent served over
HTTPS.

## Install

```bash
pip install ziran
pip install "ziran[langchain]"   # or crewai, a2a, streaming, pentest, otel, all
```

## Quick start

```bash
ziran audit ./agents/                                       # static audit, no LLM or API key
ziran scan --framework langchain --agent-path my_agent.py   # in-process campaign
ziran scan --target target.yaml                             # remote agent over HTTPS
```

Each scan writes HTML, Markdown and JSON reports to `reports/`.
[Getting Started](https://taoq-ai.github.io/ziran/getting-started/) shows the target file, the
Python API and Docker.
