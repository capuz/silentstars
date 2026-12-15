---
repo: "bobmatnyc/trusty-tools"
name: "trusty-tools"
description: "Unified Rust workspace for the trusty-* AI developer-tooling ecosystem: hybrid code search, memory palace, code analysis, PR review, and the MPM multi-agent platform — MCP servers, daemons & CLIs."
readmeQualityOk: true
url: "https://github.com/bobmatnyc/trusty-tools"
homepage: "https://trustytools.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["ai-tools", "claude", "code-search", "developer-tools", "llm", "mcp", "memory", "rust", "vector-search"]
stars: 25
forks: 10
openIssues: 436
closedIssues: 6446
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-05-19T21:45:45Z"
lastCommitAt: "2026-12-15T09:41:45Z"
lastReleaseAt: "2026-06-10T04:00:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 52
maintainers: ["bobmatnyc", "mac-duetto"]
openGraphImageUrl: "https://opengraph.githubassets.com/f848e08fbbdd02c42fa4b876256808143a4d795f820fad7a21ff0617b52a17fb/bobmatnyc/trusty-tools"
discussionCount: 1
---

# trusty-tools

**Website: [trustytools.dev](https://trustytools.dev/)**

Unified Rust workspace consolidating the entire trusty-* AI tooling ecosystem.
It combines code search, memory, analysis, orchestration, review, and
operator interfaces in one Cargo workspace. The live package inventory comes
from `cargo metadata`; the human-readable map is
[docs/reference/crate-map.md](https://github.com/bobmatnyc/trusty-tools/blob/HEAD/docs/reference/crate-map.md).

## Start here: the Architect is the way in

The Architect is the one fleet session per user. It watches the PM sessions
of the projects you name, relays between them and you, and does not implement.
It also does the configuration that needs judgment, such as which projects to
watch and per-project skills and agents.

Setup takes three steps. You do not configure any crate by hand.

1. **Run the installer.** It sets up the harness (`trusty-mpm` and the
   services it needs) and the Architect's files. It does not start a session.

   ```bash
   curl -sSf https://raw.githubusercontent.com/bobmatnyc/trusty-tools/main/install.sh | sh
   ```

   When it succeeds, the installer ends with this box:
