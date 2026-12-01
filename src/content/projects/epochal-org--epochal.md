---
repo: "epochal-org/epochal"
name: "epochal"
description: "Epochal SDKs: Rust and Python clients, an MCP server and a CLI for the Epochal API and its Time Portal."
readmeQualityOk: true
url: "https://github.com/epochal-org/epochal"
homepage: "https://epochal.com"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [60, 40]
topics: ["ai-agents", "mcp", "python", "rust", "sdk", "time-portal"]
stars: 12
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-24T16:53:07Z"
lastCommitAt: "2026-12-01T21:50:21Z"
lastReleaseAt: "2026-11-24T18:05:06Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 22
maintainers: ["epochal-release"]
openGraphImageUrl: "https://opengraph.githubassets.com/75683e7bf4d854917fe1308e064ea0aaa98a9b0bd405f64914a9a31e67b8db39/epochal-org/epochal"
---

# Epochal

Clients for the [Epochal](https://epochal.com) API: Rust crates, Python packages, an MCP server and
a CLI. `epochal-api` and `epochal-sandbox` are on both crates.io and PyPI under those names;
`epochal-mcp` and `epochal-cli` are Rust only.

Their one module today is the **Time Portal**, which serves the web, and Linux sandboxes, as they
stood at a past instant. Search and fetch return only what was published and crawled by then; a
sandbox's clock starts there and its network sees nothing later. Use it to test an agent or a
forecast against the past, with nothing from after that instant leaking in. In each package the
Time Portal is named as such: `client.time_portal(as_of)`, `Sandbox::time_portal(as_of)`,
`epochal-mcp --time-portal`, `epochal time-portal`.
