---
repo: "os-factory/otel-hook"
name: "otel-hook"
description: "Provider-neutral coding-agent hooks for OpenTelemetry"
readmeQualityOk: true
url: "https://github.com/os-factory/otel-hook"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 5
forks: 0
openIssues: 17
closedIssues: 16
watchers: 0
contributors: 4
recentReleases: 5
createdAt: "2026-07-25T16:36:58Z"
lastCommitAt: "2026-12-12T18:01:07Z"
lastReleaseAt: "2026-11-23T22:11:04Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 55
maintainers: ["antoineFrau", "semantic-release-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/0879da7b0aa7b9cc4536b54e2e443b2b923afb2bdadb9424821a0319a4722cb5/os-factory/otel-hook"
---

# @osfactory/otel-hook

Provider-neutral coding-agent hooks for OpenTelemetry.

`otel-hook` is a CLI you register as a hook in a coding agent, and a TypeScript
library you can embed. Provider adapters normalize each agent's hook protocol
into a versioned canonical event model, which is then screened for privacy,
accounted for usage, and exported over OTLP.

## Status

**Published on npm.** Install with `npm install -g @osfactory/otel-hook` or
`npx @osfactory/otel-hook`. Releases are cut automatically from Conventional
Commit PR titles on `main` — see [docs/release-checklist.md](https://github.com/os-factory/otel-hook/blob/HEAD/docs/release-checklist.md).
[Known limitations](#known-limitations) document what a given release
intentionally does and does not claim.

## Principles

- Independent of any telemetry consumer
- Explicit, immutable per-invocation identity; no ambient session state
- Provider-specific protocol adapters behind one contract
- Fail-open hook execution, fail-closed attribution
- No conversation or tool content by default
- Replay-safe usage accounting, no daemon
