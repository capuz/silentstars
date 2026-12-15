---
repo: "AtharvRaotole/weave"
name: "weave"
description: "Let your LLM agent write one short Python-like script instead of a dozen tool calls. A Rust runtime runs the independent calls in parallel. Works with OpenAI, LangChain and MCP."
readmeQualityOk: true
url: "https://github.com/AtharvRaotole/weave"
homepage: "https://pypi.org/project/weave-lang/"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [53, 43]
topics: ["agents", "ai-agents", "code-execution", "function-calling", "interpreter", "langchain", "llm", "llm-tools", "mcp", "openai"]
stars: 5
forks: 4
openIssues: 5
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-11-08T01:16:53Z"
lastCommitAt: "2026-12-15T23:43:08Z"
lastReleaseAt: "2026-11-27T08:55:36Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 72
maintainers: ["AtharvRaotole", "Golden007-prog", "jwalith4418-Mj"]
openGraphImageUrl: "https://opengraph.githubassets.com/0be77a65ee09ae9fdf519a572a964e2879df12676f4cbb8b58fdc2d9fda30015/AtharvRaotole/weave"
---

# Weave

**Review an agent’s tool calls before they run. Turn mistakes into regression tests.**

**[Review a plan](https://atharvraotole.github.io/weave/#review)** · **[Fix a failing test](https://atharvraotole.github.io/weave/regressions/)** · [Python quickstart](#quickstart) · [Integrations](#works-with) · [Results](#results)

Your agent says **“Report queued.”** Did it send the private report to the
requester or to the whole team? The reply and tool name can be identical
in both cases. The difference is one argument.

Weave lets you check the proposed recipient before dispatch and keep the
mistake as a test. If you also run scripts with Weave, its Rust runtime can
show the plan, ask your app for approval and run independent reads in parallel.
