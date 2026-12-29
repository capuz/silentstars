---
repo: "jose-compu/crisp"
name: "crisp"
description: "Crisp (.crp): high-performance prototyping language that compiles to Rust. Implicit types; native binaries."
readmeQualityOk: true
url: "https://github.com/jose-compu/crisp"
homepage: "https://crisp-lang.org"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["crisp", "programming-language", "rust", "systems-programming", "transpiler", "compiler", "implicit-typing", "prototyping", "type-inference"]
stars: 5
forks: 1
openIssues: 16
closedIssues: 130
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-12T19:01:32Z"
lastCommitAt: "2026-12-29T13:38:41Z"
lastReleaseAt: "2026-08-18T12:22:51Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 93
undervaluedScore: 63
maintainers: ["jose-compu", "cursor[bot]", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/17a8edfe1562fcc249bc31c39687a43bb70e441a1571695552877581bbfeb375/jose-compu/crisp"
---

# The Crisp Programming Language

> **Crisp (crisp-lang):** a simple, fast systems language for AI agents and humans. Compact `.crp` with implicit types compiles to native Rust. Explicit on demand, implicit by default.

Crisp is a systems language for **high-performance prototyping** and **agent-authored code**. You write compact `.crp` with **implicit typing** (plus inferred ownership and ambient errors); surface syntax avoids Rust type names in everyday source. `crisp` emits ordinary Rust; `rustc` is the soundness boundary. The binary is native: fast to write, fast `crisp check`, fast to run.

**37% more compact than the Rust it emits** (v1.10.0 `examples/`, same program surface, GPT-4 `cl100k_base`: 10 415 vs 16 638 tokens, 1.60×). Typical crate as written: **28%** fewer tokens (median of 46). LLM agents read and generate less for the same program, so they iterate quicker. Method: [llms.txt](https://crisp-lang.org/llms.txt).

**Site:** [crisp-lang.org](https://crisp-lang.org/) · [llms.txt](https://crisp-lang.org/llms.txt) for search engines and AI agents.
