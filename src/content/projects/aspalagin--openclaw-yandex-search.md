---
repo: "aspalagin/openclaw-yandex-search"
name: "openclaw-yandex-search"
description: "Yandex + Brave web search plugin for OpenClaw: parallel queries, merged and deduplicated results"
originalDescription: "Yandex + Brave web search plugin for OpenClaw: parallel queries, merged and deduplicated results"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/aspalagin/openclaw-yandex-search"
homepage: "https://openclaw.dev"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [63, 37]
topics: ["brave-search", "openclaw", "plugin", "typescript", "web-search", "yandex-search"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-04-28T09:35:18Z"
lastCommitAt: "2026-12-05T12:23:45Z"
lastReleaseAt: "2026-12-05T12:24:07Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 33
maintainers: ["aspalagin"]
openGraphImageUrl: "https://opengraph.githubassets.com/1e9e595efb73c748ff63eaa778fe559c5674293d493802a35566f0b43d223ea6/aspalagin/openclaw-yandex-search"
---

# openclaw-yandex-search — Yandex + Brave for OpenClaw

Web search for OpenClaw across two engines at once: **Yandex and Brave** are queried in parallel, the results are merged into one list and deduplicated by normalized URL (provider `multi`). If one engine fails or is not configured, the other one answers. The package also includes a standalone `yandex` provider — Yandex Search API v2 without Brave.

**In English.** Yandex + Brave web search for OpenClaw: the `multi` provider queries both engines in parallel, merges the results and removes duplicates, and keeps answering if one engine fails. A standalone `yandex` provider (Yandex Search API v2) is included as well.

`web_search` providers:

- **`multi`** — Yandex + Brave in parallel, with merging and deduplication by normalized URL;
- **`yandex`** — Yandex Search API v2 (deferred mode: `searchAsync` + polling of the operation; if the 429/501 response is returned at startup, the synchronous `/v2/web/search` is used instead, see `yandex.mode`).
