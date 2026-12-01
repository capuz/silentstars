---
repo: "davay42/mdld-parse"
name: "mdld-parse"
description: "Write RDF knowledge graphs as plain Markdown. Human-friendly semantic annotations. Zero dependencies, round-trip safe."
readmeQualityOk: true
url: "https://github.com/davay42/mdld-parse"
homepage: "http://mdld.js.org/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
topics: ["linked-data", "md", "mdld", "semantic-web", "markdown", "rdf", "agent-memory", "knowledge-graph", "ontology", "provenance"]
stars: 27
forks: 0
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-12-30T10:17:52Z"
lastCommitAt: "2026-12-01T11:56:46Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 58
maintainers: ["davay42"]
openGraphImageUrl: "https://opengraph.githubassets.com/a442678f3e1e650612d7adf60b0504602f2c0e252c8ec5be2ed2bf601dcb98fa/davay42/mdld-parse"
---

# MD-LD

**Markdown-Linked Data** — Write RDF knowledge graphs as plain Markdown. Parse to quads, generate back, merge documents. Zero dependencies, round-trip safe.

MD-LD is the only RDF format that is both writable by humans and parseable by machines in the same document. Unlike Turtle (write-only), JSON-LD (machine-only), and RDFa (embedded-in-HTML-only), MD-LD annotations flow with natural Markdown prose — making knowledge graphs readable without a renderer.

**[mdld.js.org](https://mdld.js.org/)**

## 🎯 What is MD-LD?

MD-LD is not just another RDF syntax. It's a **universal semantic writing interface** that removes the intermediary between human text and machine-readable graphs.

Traditional systems require:
```
Human → UI → App Logic → Hidden Database → APIs → Exports
```

MD-LD enables:
```
Human text → Graph immediately
```

**Core value:** Author and maintain knowledge graphs as plain text with deterministic round-trip safety. No platforms, databases, or proprietary SaaS mediation required.

```markdown
[ex] <tag:ame@example.com,2026:>

# Alice {=ex:alice .prov:Person label}

[Alice Smith] {ex:fullName}
[alice@example.com] {ex:email}
```
