---
repo: "okulev/pi-provider-lemonade"
name: "pi-provider-lemonade"
description: "pi provider for Lemonade Server"
readmeQualityOk: true
url: "https://github.com/okulev/pi-provider-lemonade"
homepage: "https://pi.dev/packages/pi-provider-lemonade"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-08-02T14:58:14Z"
lastCommitAt: "2026-12-12T18:52:46Z"
lastReleaseAt: "2026-08-15T12:12:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 29
maintainers: ["okulev"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb9a4be9d80b857c6d143e9a81abc6f2d4ce3e7495499b13d8ef1c30244f9877/okulev/pi-provider-lemonade"
---

# pi-provider-lemonade

[Pi](https://pi.dev) extension that turns your local
[Lemonade Server](https://lemonade-server.ai) into a model provider.
It discovers the models you downloaded on the server automatically — add a
model there, and it shows up in pi's `/model` list. No `models.json` editing.

## What you need

- [pi](https://pi.dev) installed (verified with pi 1.10.0; on a newer pi
  release, streaming should still work — and if it misbehaves, see
  [Troubleshooting](#troubleshooting) for a one-line switch).
- [Lemonade Server](https://lemonade-server.ai) installed and running, with at
  least one model downloaded:
  - **Web UI / Desktop App:** tick **"Downloaded Only"** to see what's ready.
  - **CLI:** `lemonade list --downloaded`.

## Quick start

1. Install the extension:

   ```sh
   pi install npm:pi-provider-lemonade
   ```

2. Start pi (`pi`). If your Lemonade Server runs on this machine with default
   settings, you're done — the extension finds it on its own.

3. In the TUI, run `/model` (or press `ctrl-l`) and pick any `lemonade/…`
   entry. Chat away.
