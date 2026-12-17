---
repo: "paoloviviani/Cerea"
name: "Cerea"
description: "Self-hosted chat for the models your gateway exposes: knowledge bases, artifacts, Python in the browser, and coding agents on your own machines. A fork of Hugging Face chat-ui."
readmeQualityOk: true
url: "https://github.com/paoloviviani/Cerea"
homepage: "https://paoloviviani.github.io/Cerea/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [61]
topics: ["chat-ui", "coding-agents", "llm", "openai-compatible", "opencode", "self-hosted", "sveltekit", "ai-agents", "chatgpt-alternative", "knowledge-base"]
stars: 5
forks: 1
openIssues: 21
closedIssues: 136
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-11T20:00:28Z"
lastCommitAt: "2026-12-17T09:24:09Z"
lastReleaseAt: "2026-10-08T11:57:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 69
maintainers: ["paoloviviani"]
openGraphImageUrl: "https://opengraph.githubassets.com/0ef2e0b2f0e9fbd18026d8bcdd655c6009add26997572da7abb53ad0ff6be247/paoloviviani/Cerea"
discussionCount: 0
---

# Cerea

**Self-hosted chat and coding agents for teams: every user with their own spend, quotas and privacy rules.**

## Try it in 5 minutes

You need Docker. The **deploy kit** (the `kit/` directory of this repository)
runs the full stack: the chat, the Pystino gateway and its console, a bundled
identity provider, a TLS proxy and the add-ons. Its installer fetches only that
directory:

```sh
curl -fsSL https://raw.githubusercontent.com/paoloviviani/Cerea/stable/kit/get-kit.sh | sh
cd cerea/kit
./configure
docker compose up -d
```

For a chat-only install, against a central Pystino (`--preset satellite`) or any
OpenAI-compatible endpoint without Pystino (`--preset generic`), and for what each
shape gives and lacks, see [docs/deploy.md](https://github.com/paoloviviani/Cerea/blob/HEAD/docs/deploy.md). The chat also runs
without the kit.
