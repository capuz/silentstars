---
repo: "moonbitlang/openseek"
name: "openseek"
description: "DeepSeek-backed MoonBit coding agent."
readmeQualityOk: true
url: "https://github.com/moonbitlang/openseek"
homepage: "https://moonbit365.com"
language: "MoonBit"
languages: ["MoonBit"]
languagePcts: [87]
stars: 120
forks: 25
openIssues: 78
closedIssues: 81
watchers: 4
contributors: 21
recentReleases: 10
createdAt: "2026-05-19T07:04:13Z"
lastCommitAt: "2026-12-14T09:35:56Z"
lastReleaseAt: "2026-11-06T13:03:03Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 37
maintainers: ["ZSeanYves", "bobzhang", "tonyfettes"]
openGraphImageUrl: "https://opengraph.githubassets.com/75fee9ce72ae8174bb22ed1ca12f260067875014ee8d2e0af1647bdcced7bd50/moonbitlang/openseek"
---

# moonbitlang/openseek

OpenSeek is a small MoonBit foundation for an OpenAI-compatible coding agent
supporting DeepSeek, Kimi, and Z.AI GLM models. The module is split into pure
data, HTTP transport, agent orchestration, and a CLI entry point so request
encoding can be tested without network access.

For a picture of how the pieces fit together — module architecture, the core
data model, and the life of one agent turn — see
[`docs/architecture.md`](https://github.com/moonbitlang/openseek/blob/HEAD/docs/architecture.md).

## Running without a checkout

`openseek-app-server` serves the working-host API at `ws://127.0.0.1:<port>/host`, intended for SSH forwarding.
Stdout announces the port, instance ID and protocol version as one JSON line;
stdin EOF ends the service. The server uses the `openseek` executable beside it;
`OPENSEEK_ENGINE` can select an engine for source builds. Clients initialize
with that instance ID and protocol version before calling the host API. Browser-origin requests are
rejected. Keep the listener and SSH forward bound to loopback.
