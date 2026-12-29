---
repo: "dkedar7/langstage"
name: "langstage"
description: "Self-hosted web chat UI for any LangGraph or deepagents agent, in Python: streaming, human approval, file browser, canvas and task board."
readmeQualityOk: true
url: "https://github.com/dkedar7/langstage"
homepage: "https://dkedar7.github.io/langstage-docs/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [68, 32]
topics: ["ag-ui", "agent-ui", "agents", "ai-agents", "chat-ui", "deepagents", "fastapi", "human-in-the-loop", "langchain", "langgraph"]
stars: 11
forks: 4
openIssues: 7
closedIssues: 135
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-02-07T04:26:31Z"
lastCommitAt: "2026-12-29T13:48:23Z"
lastReleaseAt: "2026-06-14T14:35:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 64
maintainers: ["dkedar7", "AshleyAHuang", "kkkhs"]
openGraphImageUrl: "https://opengraph.githubassets.com/f71e5478c0dd9ebc51469532225dc2a589177e4f9911c5300847e241dcdab7f2/dkedar7/langstage"
---

# LangStage

**The web stage for your LangGraph agent.** A chat workspace for [LangGraph](https://github.com/langchain-ai/langgraph) and [deepagents](https://github.com/langchain-ai/deepagents) agents — real-time streaming, a workspace file browser, scheduled runs, and a canvas for visualizations.

> Renamed from **cowork-dash** (the old package name now just installs this one, and the `cowork-dash` command still works).

**Stack**: Python (FastAPI, chat over Server-Sent Events) backend, React (TypeScript + Vite) frontend.

## Every stage for your LangGraph agent

langstage is the web stage (and namesake) of the **LangStage family**: write your agent once — any LangGraph `CompiledGraph`, from a single ReAct agent to a multi-agent supervisor — and run it on every stage with the same spec string (`module:attr` or `path/to/file.py:attr`), the same `langstage.toml` config file, and the same `LANGSTAGE_*` environment variables.
