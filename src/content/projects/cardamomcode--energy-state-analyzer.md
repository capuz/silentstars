---
repo: "cardamomcode/energy-state-analyzer"
name: "energy-state-analyzer"
description: "VS Code extension and CLI tool for analyzing the energy state of Python, TypeScript, Kotlin, C++, C#, Erlang, Rust and F# code"
readmeQualityOk: true
url: "https://github.com/cardamomcode/energy-state-analyzer"
homepage: "https://marketplace.visualstudio.com/items?itemName=cardamom-code.energy-state-analyzer"
language: "Rust"
languages: ["Rust", "F#"]
languagePcts: [74, 24]
topics: ["code-analysis", "code-analysis-tool", "fsharp", "python", "typescript", "vscode-extension", "code-quality", "code-quality-analyzer", "cognitive-complexity", "cyclomatic-complexity"]
stars: 33
forks: 8
openIssues: 7
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2025-08-01T23:26:56Z"
lastCommitAt: "2026-12-27T12:21:37Z"
lastReleaseAt: "2026-08-31T18:50:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 57
maintainers: ["dbrattli", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/32a0a42e30298824c06aa81b511bdd01b27cbbeaf71e1aee69ce4f8e59e45077/cardamomcode/energy-state-analyzer"
---

# Energy State Analyzer

**Give your AI coding agent a feedback loop for code quality, so it writes code that is easier to understand, change, and test.**

Coding agents produce working code quickly, but often with deep nesting, long functions, sprawling signatures, magic values, and `if` chains that should be a `match`. Energy State Analyzer turns those patterns into concrete, line-numbered findings with remediation guidance. An agent can read them as JSON, fix the valid ones, and verify the result. It does this inside its own edit-and-verify loop, before a human sees the code.

The fixes the analyzer asks for tend to make code easier to test. Splitting a many-path function into named steps, narrowing a long parameter list, replacing a flag with a distinct type, and flattening nested conditionals each leave smaller units with explicit inputs and fewer paths to cover. Easier testing is the mechanism behind the robustness: an agent that writes testable code is more likely to cover it, and so to catch its own mistakes.

The same detectors also run in your editor and in CI, with the same configuration, so humans and agents work to one standard.
