---
repo: "red4711/dropvault"
name: "dropvault"
description: "Vaultwarden-backed secret source for Hermes Agent — dashboard tab + Desktop/webapp page. Secrets via the bw CLI, never in LLM context."
readmeQualityOk: true
url: "https://github.com/red4711/dropvault"
homepage: "https://github.com/red4711/dropvault"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["bitwarden", "hermes-agent", "plugin", "secrets-management", "security", "self-hosted", "vaultwarden"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-04T05:32:05Z"
lastCommitAt: "2026-12-15T17:02:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 19
maintainers: ["red4711"]
openGraphImageUrl: "https://opengraph.githubassets.com/52a6f69b1fdd7624d45d8cabbd4603be59dd3ec8c9d3ad47f0a27e3c1bedccf4/red4711/dropvault"
---

# Dropvault

**A Vaultwarden-backed secret source for [Hermes Agent](https://github.com/NousResearch/hermes-agent), with a dashboard tab and a Desktop / webapp page.**

Drop secrets into a self-hosted Vaultwarden from your browser — no SSH, no
editing `.env` files by hand, and **no secret value ever entering your LLM
context, chat transcript, or logs**.

## Why

Hermes can *use* secrets (env vars → tools, `security.redact_secrets` output
redaction), but getting a new API key onto the box meant SSH + editing
`~/.hermes/.env`. Dropvault closes that loop:

```
browser (dashboard tab / Desktop page) ──> local Vaultwarden ──> bw CLI ──> Hermes env at startup
   you type the secret                       encrypted at rest       subprocess       tools read env
        here                             (value never in chat)    (value never      (value never in
                                                                   in LLM context)   LLM context)
```
