---
repo: "newmathphys/kern"
name: "kern"
description: "Zero-trust L0–L5 verification gateway in Zig 0.17: native Z3 proof-DAG checker (trusted: 0), Belnap B4 & UNSAT-core CLI, 147 Lean 4 theorems (0 sorry), 8-lane SIMD BLAKE3 (.kimg) & AI MCP server (9 tools)."
readmeQualityOk: true
url: "https://github.com/newmathphys/kern"
homepage: "https://newmathphys.github.io/kern/"
language: "Python"
languages: ["Python", "Zig"]
languagePcts: [64, 25]
topics: ["formal-verification", "lean4", "proof-carrying-code", "smt", "static-analysis", "zig", "belnap-logic", "ai-safety", "blake3", "mcp-server"]
stars: 16
forks: 3
openIssues: 16
closedIssues: 57
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-10-10T23:42:35Z"
lastCommitAt: "2026-12-04T19:56:48Z"
lastReleaseAt: "2026-10-23T15:09:16Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 85
undervaluedScore: 55
maintainers: ["newmathphys"]
openGraphImageUrl: "https://opengraph.githubassets.com/3147fed5bd678353aef53f034214fdcee942a002609293b96a4fab1940bbfe75/newmathphys/kern"
discussionCount: 1
---

# KERN — a zero-trust verification gateway for AI-generated code

> **Try it in your browser, offline, right now:** [`docs/playground/`](https://github.com/newmathphys/kern/blob/HEAD/docs/playground/) —
> the real `kernc.wasm` (wasm32-freestanding, no syscalls) executing JOIN_K, the
> Fourier–Motzkin solver, the Hamming code and `verifyProof` on a genuine Z3
> certificate — then **sabotage one byte of the proof** and watch it get rejected.
> Live: <https://newmathphys.github.io/kern/playground/>

**Three ways in:** an MCP guardrail while the agent writes code · zero-annotation
`--xray` / `--xray-none` / `--heal` before the commit · `kernc prove` with a proof DAG
re-checked by the Zig kernel (`trusted: 0 | holes: 0`) in production.

## Field evidence: KERN judged against code it did not write

> **Proof story in one page**: [`docs/PROOF.md`](https://github.com/newmathphys/kern/blob/HEAD/docs/PROOF.md) — what is checked, why it
> can be trusted, how to reproduce it in 1/5/10 minutes, and how to see it refuse.
