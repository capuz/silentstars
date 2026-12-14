---
repo: "spences10/svarness"
name: "svarness"
description: "A coding agent built with Svelte, for your terminal and your browser. Bring your own model, live components in replies, shell commands, guardrails and skills."
readmeQualityOk: true
url: "https://github.com/spences10/svarness"
homepage: "https://svarness.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai-assistant", "bun", "coding-agent", "opentui", "pi-coding-agent", "svelte", "terminal-ui", "typescript", "agent-skills", "coding-harness"]
stars: 14
forks: 1
openIssues: 68
closedIssues: 208
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-05T15:21:17Z"
lastCommitAt: "2026-12-14T10:00:48Z"
lastReleaseAt: "2026-12-13T08:07:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 95
undervaluedScore: 55
maintainers: ["spences10", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe85e1623e7dfb7a89a2763b9a886f570f1f0c79dc91c65baa1a488e7c3cb973/spences10/svarness"
---

# svarness — Svelte + Harness

svarness is a conversational coding harness built with Svelte. Ask a
question and get a streaming Markdown reply. Ask about the project and
the model inspects it with workspace tools. Ask for a change and it
edits files. Commands, reads and edits stay in the conversation. Click
a command for live output or an edited file for its diff. It runs in
the terminal, with a browser twin for the same session. Type `/` to
browse commands.

## Install and run

svarness runs on [Node.js](https://nodejs.org) 26.4 or later
(OpenTUI's native renderer uses `node:ffi`; the `svarness` command
starts Node with the flag it needs). Run it from npm in the project
you want to work on:

```sh
npx svarness@latest         # or: npm install -g svarness && svarness
npx svarness@latest --demo  # the offline guided tour, no account
npx svarness@latest --help
```

The workspace is the current directory; pass `--workspace DIR` to work
elsewhere. Add a provider with `/login`, pick this session's model
with `/model`, and save it for new sessions with `/model default` or
F2 → Model → Save as default ([providers](https://github.com/spences10/svarness/blob/HEAD/docs/providers.md)).
