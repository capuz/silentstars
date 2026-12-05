---
repo: "yinnho/diting"
name: "diting"
description: "Engine-first browser for AI agents. One Rust binary, built-in V8, no Chromium — HTTP is the only protocol face."
readmeQualityOk: true
url: "https://github.com/yinnho/diting"
homepage: "https://browser.aginx.net"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "browser-engine", "headless-browser", "rust", "v8", "web-scraping"]
stars: 16
forks: 1
openIssues: 2
closedIssues: 52
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-25T06:26:30Z"
lastCommitAt: "2026-12-05T19:38:01Z"
lastReleaseAt: "2026-11-06T07:38:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 57
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/68d43f297e98f3cf8332210585b2d09c4aeb46db864afaac6bfbb66d96ac274f/yinnho/diting"
---

# Diting

**The browser engine built for agents.** One Rust binary, zero Chromium, zero Docker. See, read, find, act, remember.

```bash
curl -fsSL https://raw.githubusercontent.com/yinnho/diting/main/install.sh | sh
diting  # → HTTP on :8089, everything below is plain REST
```

## Why agents need their own browser

Existing "browser automation" was built for humans or one-shot scraping. Agents need five things at once — **see, read, find, act, remember** — and they need them cheap:

- **7.6× faster** to agent-usable text than headless Chrome (same 20 pages, same network, p50 532 ms vs 4 053 ms)
- **~25 MB cold start, <40 MB in everyday static use** (measured whole-process); even a heavy JS page runs ~150 MB against Chrome's ~2 GB **per page**
- **Zero hard failures** where Chrome's dump-DOM produced nothing

An agent's total cost is browser efficiency × model efficiency. This is the browser half.
