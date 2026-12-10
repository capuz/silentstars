---
repo: "dfinity/imcp2"
name: "imcp2"
description: "ICP MCP"
readmeQualityOk: true
url: "https://github.com/dfinity/imcp2"
homepage: "https://mcp.internetcomputer.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["ai", "chatbots", "connector", "icp", "mcp", "cloud-engines"]
stars: 5
forks: 0
openIssues: 6
closedIssues: 6
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-06-16T13:13:58Z"
lastCommitAt: "2026-12-10T18:43:14Z"
lastReleaseAt: "2026-09-02T22:24:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 51
maintainers: ["aterga", "raymondk", "sea-snake"]
openGraphImageUrl: "https://opengraph.githubassets.com/61f5f072154bf8a34bc061d4334c4dd9b6d1bd5041ca11e2252ddc087c5db764/dfinity/imcp2"
---

# IMCP2

Minimal MCP server that bridges an LLM to the Internet Computer — packaged as
an embeddable Rust **library crate** (`imcp2`) plus a thin deployment binary.

The LLM only ever speaks **textual Candid**; this server does all the
encoding/decoding and signing against the IC via
[`ic-agent`](https://github.com/dfinity/agent-rs). The MCP layer is the
[official Rust SDK](https://github.com/modelcontextprotocol/rust-sdk) (`rmcp`).

**This server reaches only canisters an app opted in.** A canister being publicly
callable is not a statement by its operators that they want an agent reading it
or driving it, so every tool that touches one — `get_canister_candid`,
`get_canister_api_doc`, `get_canister_oql_schema`, `canister_query` and
`canister_update_call` — works **only** on a canister the owning app declares in
its
[service-discoverability](https://docs.internetcomputer.org/guides/frontends/service-discoverability/)
manifest at `/.well-known/ic-architecture`. Publishing that manifest is how an
app's operators opt in; an app that publishes none can still be resolved and
discovered, but none of its canisters can be read or called through this server.
