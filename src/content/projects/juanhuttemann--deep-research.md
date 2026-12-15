---
repo: "juanhuttemann/deep-research"
name: "deep-research"
description: "Deep research agent for the terminal and browser. Plans a question into sub-topics, researches them in parallel on the web, fact-checks every claim against the pages it read, and writes a cited, auditable report (Markdown/PDF/JSON) you can ask follow-ups about. Any OpenAI-compatible, local or Claude model; free by default via OpenRouter + SearXNG."
readmeQualityOk: true
url: "https://github.com/juanhuttemann/deep-research"
language: "Go"
languages: ["Go"]
languagePcts: [84]
topics: ["ai-agent", "citations", "cli", "deep-research", "fact-checking", "firecrawl", "golang", "llm", "local-llm", "openai-compatible"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-25T02:37:41Z"
lastCommitAt: "2026-12-15T15:05:23Z"
lastReleaseAt: "2026-11-29T19:54:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 52
maintainers: ["juanhuttemann"]
openGraphImageUrl: "https://opengraph.githubassets.com/69adbad3ace0866d857196d0c60a3270927541b7556da0b7cd6be21ef46f3168/juanhuttemann/deep-research"
---

# deep-research

Deep research that checks its own claims, from your terminal, your browser
or your coding agent. `drsh` plans the question, reads the web in parallel,
checks each claim against the text of the pages it read, and saves a cited
report as Markdown, PDF and JSON.

[Install](#quick-install) · [See a run](#what-a-run-looks-like) · [Use it from an agent](#use-it-from-an-agent)

- **Free by default.** OpenRouter's free models and public SearXNG search: a
  free key is all it needs. If a search fails, or you turn search off, the
  model suggests pages and drsh fetches them itself.
- **Nothing passes as read that was not.** Reports mark sources that were
  `snippet only` or `never fetched`, and instant answers, which skip the
  fact-check, as unchecked.
- **Your past runs stay searchable, offline.** `drsh kb search` needs no key
  or model; `--revisit` has a new run try a saved page again, live.

## Quick install

Linux, macOS, WSL2, Termux (installs to `~/.local/bin`):

```sh
curl -fsSL https://raw.githubusercontent.com/juanhuttemann/deep-research/main/scripts/install.sh | bash
```

Windows (native, PowerShell; without the live terminal UI, see below):
