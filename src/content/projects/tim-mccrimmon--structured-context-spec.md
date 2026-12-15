---
repo: "tim-mccrimmon/structured-context-spec"
name: "structured-context-spec"
description: "A community-driven specification for creating, validating, and versioning structured context for AI systems"
readmeQualityOk: true
url: "https://github.com/tim-mccrimmon/structured-context-spec"
homepage: "https://structuredcontext.dev"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai", "context", "context-engineering", "structured-context", "agent-context", "context-management", "open-source", "scs", "specification", "yaml"]
stars: 20
forks: 3
openIssues: 4
closedIssues: 9
watchers: 2
contributors: 2
recentReleases: 2
createdAt: "2026-01-05T18:51:44Z"
lastCommitAt: "2026-12-15T17:00:57Z"
lastReleaseAt: "2026-11-17T21:48:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 59
maintainers: ["tim-mccrimmon"]
openGraphImageUrl: "https://opengraph.githubassets.com/0843bf8a67800292c7e7c58127fb1df49d0aad172cd588452da60db5f0858df3/tim-mccrimmon/structured-context-spec"
discussionCount: 1
---

# Structured Context Specification (SCS)

**Approved, versioned context that serves as the source of truth for AI.**

SCS is an open specification for the context an AI works within: the rules it follows, the
things it must never do, and the facts it should treat as given. That context lives in a
small, validated bundle. Once a person approves a version, it doesn't change. Whatever your AI
vendor or runtime needs (a `CLAUDE.md`, an `AGENTS.md`, a system prompt, a gateway policy) is
a rendering of that bundle, and can always be traced back to the version it came from.

---

## Why

Most teams building with AI already manage context, usually by hand: instruction files,
rules folders, prompts copied between tools, decisions re-explained every session. It works
for a while. Then it drifts, conflicts, and nobody can say with confidence what the AI was
told, which version, or who decided it.

For regulated organizations, that last question matters most. When an auditor asks how an AI
tool was governed, the answer needs to be a record: what was approved, by whom, and when.
