---
repo: "LarsArtmann/typespec-asyncapi"
name: "typespec-asyncapi"
description: "TypeSpec emitter for AsyncAPI 3.1 specifications"
readmeQualityOk: true
url: "https://github.com/LarsArtmann/typespec-asyncapi"
homepage: "https://typespec-asyncapi.lars.software"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [83]
topics: ["asyncapi", "typespec", "emitter", "typespec-emitter"]
stars: 17
forks: 1
openIssues: 2
closedIssues: 297
watchers: 1
contributors: 4
recentReleases: 7
createdAt: "2025-08-29T13:26:10Z"
lastCommitAt: "2026-12-18T05:43:35Z"
lastReleaseAt: "2026-11-21T06:29:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 77
maintainers: ["LarsArtmann", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b06e788262f60488ffdf058e76749186292c14e914cb783a0780bed40d7fc35b/LarsArtmann/typespec-asyncapi"
discussionCount: 1
---

---

A TypeSpec emitter that transforms TypeSpec service definitions into [AsyncAPI 3.1](https://www.asyncapi.com/) specifications. Define your event schemas, channels, and operations in TypeSpec, then generate standards-compliant AsyncAPI YAML or JSON.

For teams building event-driven APIs who want a **typed, validated, protocol-aware** AsyncAPI source of truth instead of hand-written YAML. Every byte of output is validated against the official AsyncAPI 3.1.0 JSON Schema (AJV) across a 300+-test compliance suite; all 19 protocol bindings are auto-generated from `@asyncapi/specs` with version auto-injection, field-level validation, and placement checking.
