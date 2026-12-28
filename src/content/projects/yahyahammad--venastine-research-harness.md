---
repo: "YahyaHammad/Venastine-Research-Harness"
name: "Venastine-Research-Harness"
description: "Security-first agentic harness for LLMs, built for long-horizon research in math, computer science and the domain sciences: tool-using chat plus a ten-pass pipeline that fact-checks and scores its own claims."
readmeQualityOk: true
url: "https://github.com/YahyaHammad/Venastine-Research-Harness"
homepage: "https://huggingface.co/spaces/SolenopsisCampo/VenastineHarnessDemo"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent", "agentic-ai", "security", "agent-harness", "anthropic", "deep-research", "fact-checking", "gemini", "llm", "llm-agents"]
stars: 9
forks: 9
openIssues: 24
closedIssues: 227
watchers: 1
contributors: 13
recentReleases: 10
createdAt: "2026-07-09T14:26:20Z"
lastCommitAt: "2026-12-28T07:55:49Z"
lastReleaseAt: "2026-11-06T10:23:29Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 75
maintainers: ["claude", "YahyaHammad", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1295369149/e2511e8d-03de-453d-ac13-8605e7c49e6b"
discussionCount: 0
---

# Venastine Research Harness

**Venastine Research Harness is an open-source, security-first agentic harness for large language models. Its research pipeline answers a question, then breaks the answer into claims, checks each one against the sources it cites, critiques it, and tiers it by a formula in code rather than by the model's own word, and it leaves every step on disk for you to check.**

An agentic harness built from scratch — no LangChain, no agent framework — with two modes that share the same machinery:

- **Chat** — a normal tool-using assistant loop.
- **Research** — a ten-pass pipeline that writes an answer, then independently fact-checks and critiques its own claims, audits the assumptions hiding underneath them, scores every claim by a fixed formula rather than by asking the model how sure it is, and revises only what came back flagged.

Works with Anthropic, any OpenAI-compatible provider (OpenAI, DeepSeek, Groq, Mistral, local endpoints), and Google Gemini.
