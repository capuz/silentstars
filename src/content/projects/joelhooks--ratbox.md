---
repo: "joelhooks/ratbox"
name: "ratbox"
description: "🧃 Self-hosted files for agents with CLI and MCP. Built with Alchemy Domain and Effect. Store originals on disk, SeaweedFS, S3, Cloudflare R2 or other S3 endpoints."
readmeQualityOk: true
url: "https://github.com/joelhooks/ratbox"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [78]
stars: 29
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-12T14:38:45Z"
lastCommitAt: "2026-12-28T13:32:07Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 20
maintainers: ["joelhooks", "shitratgit[bot]", "tarik02"]
openGraphImageUrl: "https://opengraph.githubassets.com/386dbc240bcd85190aced56606cc73942a445e9dad6e1e331b259530a8307222/joelhooks/ratbox"
---

Ratbox is a self-hosted file service for agents with a CLI, four direct MCP tools and [read-only code mode](#read-only-code-mode). Save a file on one machine, pass a pinned reference, then fetch and verify the same bytes in another agent’s workspace. Each agent needs private HTTPS access and its own grant. Neither machine needs a NAS mount, an S3 key, or access to the other agent’s filesystem.

🧃 [Build the iPhone share card](https://github.com/joelhooks/ratbox/blob/HEAD/examples/ios/README.md) to save photos, PDFs, links and other files from the iOS share sheet. **Save to Ratbox** copies one pinned Tailscale URL per file. Paste it into an agent chat when you’re ready.

## Try it locally

Start with Node 24.18 or later, pnpm 11.29.0 and a POSIX filesystem. The first demo runs two agents against a disposable local directory. It signs real CLI and MCP requests, interrupts an upload, restores the drive and compares the downloaded bytes. No cloud account, NAS, Docker or existing Rat King installation is needed.

```sh
gh repo clone joelhooks/ratbox
cd ratbox
pnpm install --frozen-lockfile
pnpm demo:filesystem
pnpm ratbox adapters
```
