---
repo: "jhisse/spoor"
name: "spoor"
description: "Local-first LLM observability. Inspect agent traces, token usage, latency and estimated costs with one binary and one SQLite file."
readmeQualityOk: true
url: "https://github.com/jhisse/spoor"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["go", "llm", "observability", "opentelemetry", "otlp", "sqlite", "tracing", "claude-code", "github-copilot", "llm-observability"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-05T23:01:02Z"
lastCommitAt: "2026-12-16T02:07:56Z"
lastReleaseAt: "2026-11-10T11:41:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["jhisse", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1406462055/cc1b647f-c12c-4cc5-a0ba-1cc303182795"
---

# spoor

**See where your agent's context grew and where the prompt cache broke.**<br>
One binary, one SQLite file, OpenTelemetry in. No account, no key, no cloud.

[Try it](#try-it) · [Send traces](#send-traces) · [What you see](#what-you-see) · [Connect an agent](#connect-an-agent) · [Operating](#operating) · [Limits](#limits)

spoor receives OpenTelemetry traces from LLM applications and coding agents, stores them, and shows what each model call added to its context, where the prompt cache broke, and where the time, the tokens and the money went. Your agent can read the traces too.
