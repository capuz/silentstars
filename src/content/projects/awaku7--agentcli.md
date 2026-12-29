---
repo: "awaku7/agentcli"
name: "agentcli"
description: "LLM agent running on your local PC, Compatible with various LLM models. Can do anything."
readmeQualityOk: true
url: "https://github.com/awaku7/agentcli"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["agentic-ai", "chatcompletion-api", "claude", "gemini", "openai", "openrouter", "responses-api", "xai", "azure", "gemini-api"]
stars: 12
forks: 3
openIssues: 1
closedIssues: 42
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-11T04:21:24Z"
lastCommitAt: "2026-12-29T11:58:03Z"
lastReleaseAt: "2026-03-05T12:54:40Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 65
maintainers: ["claude", "awaku7"]
openGraphImageUrl: "https://opengraph.githubassets.com/fd080b958d8c04684b7331247d717935150deeb779f20e84be59b85d66750507/awaku7/agentcli"
discussionCount: 1
---

Your AI models. Your tools. Your environment.

---

**UAG is an open-source AI agent that runs on your own machine.** You choose the
language model; UAG gives it tools to work with your files, code, browser,
connected services, and devices. Switch models without changing your tools or
the way you work.

- **Any model.** 30+ providers, from OpenAI, Claude, and Gemini to local models
  through Ollama, llama.cpp, or LM Studio.
- **Real tools.** 200+ built in, plus MCP servers, Agent Skills, and plugins.
- **One agent, several interfaces.** Terminal, desktop app, browser, or another
  agent.

UAG does not provide a model. You need an API key for a hosted provider, or a
model running locally.

## Quick start

You need **Python 3.11 or later**. Install UAG from
[PyPI](https://pypi.org/project/uag/) and start it in the folder you want to
work in:

```bash
python -m pip install --upgrade uag
uag
```

If no provider is configured yet, `uag` starts a setup wizard. To run setup
yourself:
