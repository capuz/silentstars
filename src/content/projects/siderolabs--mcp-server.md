---
repo: "siderolabs/mcp-server"
name: "mcp-server"
description: "MCP server exposing Sidero Labs products (Omni, Talos, Image Factory) to agents over stdio or HTTP."
readmeQualityOk: true
url: "https://github.com/siderolabs/mcp-server"
language: "Go"
languages: ["Go"]
languagePcts: [85]
stars: 5
forks: 6
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 21
recentReleases: 2
createdAt: "2026-11-12T13:53:07Z"
lastCommitAt: "2026-12-29T13:44:47Z"
lastReleaseAt: "2026-11-23T15:36:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 49
maintainers: ["shanduur", "utkuozdemir"]
openGraphImageUrl: "https://opengraph.githubassets.com/38152a0458ca00df7d9c609a549722b4f2053b5ed30dbaf2af1470a64338460f/siderolabs/mcp-server"
---

# siderolabs-mcp-server

[MCP](https://modelcontextprotocol.io) server exposing Sidero Labs products ([Omni](https://github.com/siderolabs/omni), [Talos](https://github.com/siderolabs/talos), [Image Factory](https://github.com/siderolabs/image-factory)) to agents over stdio or HTTP.

## Backends

| Backend | Enabled when |
| ------- | ------------ |
| Omni | `OMNI_ENDPOINT` and `OMNI_SERVICE_ACCOUNT_KEY` set |
| Talos (direct) | usable talosconfig (`TALOSCONFIG` or `~/.talos/config`; `--talos-context` picks a context) |
| Image Factory | always (`--image-factory-url`, default `https://factory.talos.dev`; `IMAGE_FACTORY_TOKEN` is sent as a bearer token if set) |
| Image Factory Enterprise | the factory identifies itself as Image Factory Enterprise at startup |

What an agent may actually call is decided by the [policy](#policy).
