---
repo: "storkme/hostside"
name: "hostside"
description: "Run AI agent code in Firecracker microVMs. The keys and the rules stay on the host."
readmeQualityOk: true
url: "https://github.com/storkme/hostside"
homepage: "https://hostside.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [70]
topics: ["ai-agents", "coding-agents", "firecracker", "llm", "mcp", "microvm", "rust", "sandbox", "security", "self-hosted"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-05T22:18:39Z"
lastCommitAt: "2026-12-22T20:10:34Z"
lastReleaseAt: "2026-12-21T00:49:49Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 48
maintainers: ["storkme"]
openGraphImageUrl: "https://opengraph.githubassets.com/679580dfcb068eff759eb4ac8f3b4e0c4f919f0e550350079570efe2f15c8093/storkme/hostside"
---

# hostside

Let an agent run code without handing it your keys.

hostside gives each client a Firecracker microVM of its own, on a Linux
host you run. Here a *client* is one identity of the broker: your tooling,
with a Unix socket of its own (`hostside-agent`, the program that is PID 1 in
every guest, is not that). The machine has a disk and a toolchain and nothing worth
stealing: no network card and, by default, no token or key. (The broker puts
none there, and refuses a command whose arguments or environment hold a
credential's shape. An operator can deliberately let named environment
variables of a command carry a credential into a guest, with
`secret_env_allow`. What a client uploads is taken as sent, and an operator
can have uploads that hold a credential's shape refused, with
`uploads_secret_check`; SPEC.md describes both.) Data can reach
anything beyond the host in exactly three ways, and each one is a process on
the host that checks, limits and records what goes through. The runner also
keeps each guest's serial console in a file on the host, readable by root
alone ([docs/runner.md](https://github.com/storkme/hostside/blob/HEAD/docs/runner.md)).
