---
repo: "mnemonica-ai/oshepherd"
name: "oshepherd"
description: "Oshepherd: Ollama instances Orchestration"
readmeQualityOk: true
url: "https://github.com/mnemonica-ai/oshepherd"
homepage: "https://mnemonica-ai.github.io/oshepherd/"
language: "Python"
languages: ["Python", "PLpgSQL"]
languagePcts: [64, 30]
topics: ["llmops", "ollama", "orchestration", "llm", "llm-tools", "celery", "fastapi", "redis", "supabase"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 1
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2024-04-02T00:38:09Z"
lastCommitAt: "2026-12-22T12:47:17Z"
lastReleaseAt: "2025-03-23T14:32:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 65
maintainers: ["p1nox", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/638de237d6ab3e8639c6069e8a033494952e3c69ea72b5d395ec96ba8fdf7d37/mnemonica-ai/oshepherd"
---

# oshepherd

  &nbsp;&nbsp;&nbsp;<b>+</b>&nbsp;&nbsp;&nbsp;

Distributed inference for your Ollama servers, using **Supabase as the primary
broker**. Point the official Ollama Python client at one gateway and let
oshepherd route requests to your connected workers. Models and inference stay on
your machines; prompts, jobs and results pass through Supabase.

## Demo and walkthroughs

**Choose a walkthrough:**

| Example | Where Supabase runs | Needs | Guide |
| --- | --- | --- | --- |
| Fully local | Docker containers on your machine, including Studio | Python 3.12, uv, Docker, Supabase CLI **3.6.0**, `psql`, Ollama | [Local walkthrough](https://github.com/mnemonica-ai/oshepherd/blob/HEAD/docs/supabase-walkthrough.md) |
| Supabase Cloud | Hosted project created by `oshepherd share`; Ollama stays on your machine | Python 3.12, uv, a Supabase account, Ollama | [Cloud walkthrough](https://github.com/mnemonica-ai/oshepherd/blob/HEAD/docs/supabase-cloud-walkthrough.md) |
