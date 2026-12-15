---
repo: "Rul1an/assay"
name: "assay"
description: "Check MCP tool calls against a policy and review the decisions offline. A local proxy between an MCP client and a stdio server: each routed tools/call is allowed or denied before it is forwarded, with an optional decision log. Verifies evidence bundles offline. Optional Linux kernel controls. No hosted backend."
readmeQualityOk: true
url: "https://github.com/Rul1an/assay"
homepage: "https://getassay.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [66]
topics: ["rust", "ai-agents", "mcp", "policy-as-code", "mcp-server", "policy-enforcement", "agent-security", "evidence-bundles", "github-actions", "provenance"]
stars: 17
forks: 3
openIssues: 25
closedIssues: 552
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-12-20T22:56:24Z"
lastCommitAt: "2026-12-15T09:53:47Z"
lastReleaseAt: "2025-12-27T13:31:15Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "community_hub"]
healthScore: 99
undervaluedScore: 67
maintainers: ["codex", "Rul1an"]
openGraphImageUrl: "https://opengraph.githubassets.com/465beb84be881f34129cf72ba905219a2351383af5777836622c074681a6ba08/Rul1an/assay"
discussionCount: 23
---

---

For developers whose agent (Claude Code, Cursor, Codex or their own) calls tools on a local stdio MCP server, and who want each call checked against a policy before it is forwarded.

```text
[assay] ALLOW get_time
[assay] DENY write_file (reason: Tool is not in the allowlist)
```

An allow is the decision to forward a call, never proof that the action happened. [Enforcement and evidence](#enforcement-and-evidence) lists what Assay enforces, what it records and what it leaves unproven.

### Quickstart

Install the CLI on Linux or macOS:

```bash
curl -fsSL https://getassay.dev/install.sh | sh
assay --version
```

If you prefer to build from source, run `cargo install assay-cli --version 9.0.0 --locked`.
For installation diagnostics, run `assay doctor`.

Write a policy. This one allows one tool and constrains its arguments; other tool names are denied:

```yaml
# policy.yaml
version: "2.0"
name: "my-policy"
tools:
  allow: ["get_time"]
schemas:
  get_time:
    type: object
    additionalProperties: false
```

Start your MCP server through Assay. In your MCP client's configuration, this command takes the place of the server's own command:
