---
repo: "Dicklesworthstone/franken_agent_detection"
name: "franken_agent_detection"
description: "Deterministic, local, read-only Rust crate for coding agents: a detection layer reporting which agents are installed, and a connectors layer that reads each agent's own session history into one normalized conversation model across 34 connectors. Synchronous, no network, never writes to an agent's store."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_agent_detection"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["coding-agents", "developer-tools", "filesystem", "mcp", "rust", "agent-detection"]
stars: 15
forks: 27
openIssues: 2
closedIssues: 25
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-02-16T03:01:45Z"
lastCommitAt: "2026-12-01T21:45:38Z"
lastReleaseAt: "2026-09-07T20:35:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 87
undervaluedScore: 73
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1158875990/eb283ac2-8f2f-4f29-8aae-317134a1fec3"
---

# franken-agent-detection

A Rust crate with two layers for working with local coding-agent tools:

1. **Detection** (always available, no features): which coding agents are
   installed on this machine, as one stable, JSON-serializable report.
2. **Connectors** (`connectors` feature and friends): read each agent's own
   session history into one normalized conversation model, with discovery,
   provenance, streaming and resumable ingestion. This is the parsing layer
   [`cass`](https://github.com/Dicklesworthstone/coding_agent_session_search)
   builds its search index on.

```bash
cargo add franken-agent-detection                                # detection only
cargo add franken-agent-detection --features all-connectors      # every connector
```

Everything is synchronous, local and read-only: no async runtime, no network,
and no connector ever writes to an agent's store.
