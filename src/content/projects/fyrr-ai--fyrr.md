---
repo: "fyrr-ai/fyrr"
name: "fyrr"
description: "Blazing-fast, serverless context layer for software factories and AI agents. No database. Just a bucket."
readmeQualityOk: true
url: "https://github.com/fyrr-ai/fyrr"
homepage: "https://fyrr.dev"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [69, 28]
topics: ["ai-agents", "hybrid-search", "lance", "mcp", "permissions", "rag", "rust", "s3", "search", "coding-agents"]
stars: 17
forks: 3
openIssues: 49
closedIssues: 615
watchers: 0
contributors: 5
recentReleases: 3
createdAt: "2026-11-15T16:04:21Z"
lastCommitAt: "2026-12-28T14:08:38Z"
lastReleaseAt: "2026-12-24T18:33:01Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 98
undervaluedScore: 57
maintainers: ["tomsej", "arjunbattula17", "musi22"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e21cd4acbab967b5ed868b22745fc5a1fcdff6d7fa2c4eb2429c5413745efc7/fyrr-ai/fyrr"
discussionCount: 0
---

fyrr is open source full-text and vector search for teams and their agents: blazing fast, scalable
and cheap. Connect your apps, index them in your own S3 bucket and get the right context from a
million documents in [~13&nbsp;ms](https://fyrr.dev/#numbers).

A real terminal at real speed. [`fyrr search`](https://github.com/fyrr-ai/fyrr/blob/HEAD/docs/cli.md#search-as-you-type) (needs v0.3.0) finds the
right ones of 20,000 files as you type, then Claude Code answers a question from them.
[How it was recorded](https://github.com/fyrr-ai/fyrr/blob/HEAD/docs/assets/demo-run.json).

## Quick start

Let your agent search a folder of your notes. fyrr runs on your CPU, without an account or an API key.
You need Docker Compose 2.23.1 or later. The first start downloads 667 MB.

```sh
curl -fsSLO https://raw.githubusercontent.com/fyrr-ai/fyrr/main/examples/local-cache/compose.yaml
echo "FYRR_NOTES=$HOME/notes" > .env   # your folder with Markdown and text files
docker compose up --wait
```

Connect Claude Code, then ask it about your notes:

```sh
claude mcp add fyrr --scope user -- \
  docker compose -p fyrr-local-cache exec -T fyrr python3 /cache reader serve
```
