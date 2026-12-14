---
repo: "jasonworden/mermaid-lint"
name: "mermaid-lint"
description: "Validate Mermaid diagrams in Markdown! Catch real syntax errors using the official parser, built for CI."
readmeQualityOk: true
url: "https://github.com/jasonworden/mermaid-lint"
homepage: "https://mermaidlint.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["ci", "cli", "developer-tools", "diagrams", "formatter", "jest", "lint", "linter", "markdown", "markdown-lint"]
stars: 14
forks: 6
openIssues: 18
closedIssues: 116
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-16T08:45:05Z"
lastCommitAt: "2026-12-14T10:00:54Z"
lastReleaseAt: "2026-08-05T18:38:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 55
maintainers: ["jasonworden", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/933efa53d1371f4746ca541ce9f5f3b1b7f510ee195d4c82c0b3b95b61719c75/jasonworden/mermaid-lint"
---

# mermaid-lint 🧜‍♂️

Validate Mermaid diagrams embedded in Markdown files. Uses the official `mermaid.parse()` API — catches real syntax errors, not just missing diagram-type keywords.

**[jasonworden.com/mermaid-lint](http://jasonworden.com/mermaid-lint)**

The full documentation is at [mermaidlint.com](https://mermaidlint.com). To try it
without installing anything, paste a diagram into the
[playground](https://mermaidlint.com/playground/). For AI tools, the same docs are
plain text at [mermaidlint.com/llms.txt](https://mermaidlint.com/llms.txt).

⚡ **Fast by default** — a Rust/WASM parser validates the happy path in ~0.1 ms/diagram; the heavyweight pure-JS `mermaid.parse()` path loads only when a diagram errors, or is of a type the fast parser under-checks (class and mindmap diagrams, and a few rarer ones). [See the benchmarks](https://github.com/jasonworden/mermaid-lint/blob/HEAD/docs/performance.md)

Catches real syntax errors as you type — here the [VS Code extension](https://github.com/jasonworden/mermaid-lint/blob/HEAD/packages/vscode) flagging an unterminated edge label in a `.mmd` file:
