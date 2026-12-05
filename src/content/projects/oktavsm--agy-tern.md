---
repo: "oktavsm/agy-tern"
name: "agy-tern"
description: "Native Tern terminal frontend for the official Antigravity CLI over ACP"
readmeQualityOk: true
url: "https://github.com/oktavsm/agy-tern"
homepage: "https://github.com/oktavsm/agy-tern#readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["acp", "antigravity", "bun", "cli", "terminal-ui", "tern", "typescript"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-17T19:51:33Z"
lastCommitAt: "2026-12-05T19:41:02Z"
lastReleaseAt: "2026-11-20T18:43:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 66
maintainers: ["oktavsm"]
openGraphImageUrl: "https://opengraph.githubassets.com/b22f9a73f97ae7b5a10a5e77fcce93ce83ca5a845e8532345bb7d3fa1bd0f800/oktavsm/agy-tern"
---

# agy-tern

Native [Tern](https://docs.stencil.so/tern/protocol/index.md) terminal frontend built for the official Antigravity CLI (`agy`) over the [Agent Client Protocol (ACP)](https://agentclientprotocol.com/).

`agy-tern` spawns `agy acp --sandbox` as a subprocess and renders streaming replies, collapsible reasoning traces, task plans, diffs, clickable tool outputs, media inspection, interactive follow-up modals, and explicit one-time approvals natively through the Tern Surface Protocol (TSP).

> **Third-party notice**: `agy-tern` is an independent open-source frontend, not an official Google or Stencil product. Authentication, credentials, model routing, tool execution, and Google API communication remain inside the official `agy` binary. Using the official CLI does not bypass account limits or quotas.

---

## Install (No `git clone` Needed)

Install the latest verified GitHub Release directly into `~/.local/share/agy-tern` and link `~/.local/bin/agy-tern` in one command:

```sh
curl -fsSL https://raw.githubusercontent.com/oktavsm/agy-tern/main/scripts/install.sh | bash
```
