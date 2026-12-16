---
repo: "usestring/cli"
name: "cli"
description: "String Web Access command-line client"
readmeQualityOk: true
url: "https://github.com/usestring/cli"
language: "Go"
languages: ["Go"]
languagePcts: [97]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-11-02T14:02:21Z"
lastCommitAt: "2026-12-16T02:12:50Z"
lastReleaseAt: "2026-12-02T19:56:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 49
maintainers: ["asavor", "github-actions[bot]", "EllAchE"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa85cd3cf84f182499749df5b8810dc4a41cfdff30940d61db32de96d8ef0620/usestring/cli"
---

# String Web Access CLI

Use String Web Access from a terminal. The CLI supports fetch, search, direct HTTP requests, and sitemap jobs. Responses go to stdout, so they can be piped to other commands.

**It works without a key.** Once `string` is [installed](#install), `string fetch` and `string search` run keyless, within a daily allowance per IP address, so the first call needs no account:

```bash
string search "string web access"
string https://example.com
```

For more, and for `request` and `sitemap`, sign in with `string login` or set `STRING_API_KEY`.

## Install

Pick whichever fits. Each installs the same native binary, `string`.

```bash
# macOS and Linux: installs string and adds the skill to your coding agents
curl -fsSL https://raw.githubusercontent.com/usestring/cli/main/install.sh | sh
brew tap usestring/cli https://github.com/usestring/cli && brew install usestring/cli/string

# Docker, e.g. in CI (pass -e STRING_API_KEY to use a key)
docker run --rm ghcr.io/usestring/cli search "your query"

# Anywhere with Node.js, once npm serves 0.2.0: installs string, adds the skill and signs you in
npx -y @usestring/cli init      # or: npm install -g @usestring/cli
```
