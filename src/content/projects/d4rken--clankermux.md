---
repo: "d4rken/clankermux"
name: "clankermux"
description: "A self-hosted gateway for coding agents."
readmeQualityOk: true
url: "https://github.com/d4rken/clankermux"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["claude-code", "codex", "llm", "ohmypi", "piagent"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 17
recentReleases: 0
createdAt: "2026-05-13T12:19:38Z"
lastCommitAt: "2026-12-04T04:30:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 53
maintainers: ["d4rken"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1237691540/6d9cd797-ef53-4a7c-8e1d-292960d762bb"
---

A gateway that puts the model accounts you pay for behind one API. Your coding
clients point at ClankerMux instead of a provider; it picks which account serves
each request, tries another on rate limits or temporary failures, and enforces
what each client may reach.

## Highlights

* **Harnesses**: Claude Code, Codex, OpenCode, Pi Agent, Oh My Pi. Two
  endpoints: `/wire/anthropic` for the Messages API, `/wire/openai` for
  Responses and Chat Completions.
* **Providers**: Anthropic, Codex and Grok (SuperGrok / X Premium) OAuth
  logins, Claude and OpenAI API keys, OpenRouter, Ollama, and other compatible
  endpoints. Experimental ones are marked in the dashboard.
* Priority-based account selection, preferring earlier weekly resets among
  accounts with capacity at the same priority.
* Sticky session routing for prompt-cache hit rates, surviving priority edits
  and failover.
* Cross-account failover on any provider, 429 burst retries for Anthropic OAuth
  accounts, and family-scoped 529 breakers for official Anthropic accounts.
* Reusable model aliases, such as `good-model` or `fast-model`, with ordered
  fallback targets.
