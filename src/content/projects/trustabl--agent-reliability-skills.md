---
repo: "trustabl/agent-reliability-skills"
name: "agent-reliability-skills"
description: "Forge Claude Code skills generate more reliable agents"
readmeQualityOk: true
url: "https://github.com/trustabl/agent-reliability-skills"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["adk", "ag2", "ai", "anthropic", "autogen", "coding", "constraints", "crewai", "failures", "forge"]
stars: 67
forks: 56
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-10-30T04:59:40Z"
lastCommitAt: "2026-12-01T23:54:17Z"
lastReleaseAt: "2026-12-01T06:14:11Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 43
maintainers: ["sairenchristianbuerano", "ericksondelacruz", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b3052e1cd40a820d0e6d26fb6e994e09bfb6e44f299cf54158f99eaeca7fb47/trustabl/agent-reliability-skills"
---

# Agent Reliability Skills MCP server

Forge Claude Code skills generate more reliable agents.

Agent Reliability Skills is the MCP server for Trustabl Forge. It writes a pre-coding reliability skill for **your**
repository: Forge reads the repository's dependency manifests (`package.json`, `pyproject.toml`, `requirements.txt`,
`go.mod` and others), finds the agent SDKs it uses, and builds a `SKILL.md` from Trustabl's detection rules for
exactly those SDKs. An agent that reads the skill applies the rules while it writes code, instead of meeting them
later as findings in a scan.

The skill is generated per repository. It is not a fixed skill to install, and it changes as your dependencies
and Trustabl's rules change.

Supported SDKs include the Claude Agent SDK, OpenAI Agents SDK, Google ADK, MCP, LangChain and LangGraph, CrewAI,
Pydantic AI, the Vercel AI SDK and AutoGen.

---

    Every one of these generates the same skill on your own machine.<br>
    Scanning agent code instead? <a href="https://github.com/trustabl/agent-reliability-analyzer#trustabl-partners">Agent Reliability Analyzer</a> has twelve more front doors.

---
