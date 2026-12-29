---
repo: "areal-project/AReaL-Harness"
name: "AReaL-Harness"
description: "A token-efficient, low-latency agent runtime & harness framework (Rust Core, OS-sandboxed Runtime, CLI/TUI/Web/Desktop, ACP v1) from the AReaL open-source ecosystem."
originalDescription: "A token-efficient, low-latency agent runtime & harness framework (Rust Core, OS-sandboxed Runtime, CLI/TUI/Web/Desktop, ACP v1) from the AReaL open-source ecosystem."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/areal-project/AReaL-Harness"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [42, 35]
topics: ["acp", "agent-runtime", "ai-agents", "cli", "developer-tools", "rust", "sandbox"]
stars: 50
forks: 8
openIssues: 15
closedIssues: 86
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-09-21T03:45:34Z"
lastCommitAt: "2026-12-29T14:31:54Z"
lastReleaseAt: "2026-10-10T00:40:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 42
maintainers: ["Sailfishc", "IF007"]
openGraphImageUrl: "https://opengraph.githubassets.com/69f7e11bbe827d2eb87f05d07e808310266d3aa47704b500582f3fb6abb6b774/areal-project/AReaL-Harness"
---

**Chinese** | [English](https://github.com/areal-project/AReaL-Harness/blob/HEAD/README.en.md)

## 🎯 Focus On

- **Multi-Agent**: Split tasks through Agent delegation and Workgroups, coordinate dependencies, and aggregate results.
- **Unlimited Context**: Continue sessions through context compression and checkpoints, while preserving the original history.
- **Long-Horizon Tasks**: Advance multi-stage work around persistent sessions, task plans, and recovery mechanisms.
- **Efficient Execution**: Built on Rust + Tokio asynchronous execution with layered concurrency control, targeting high throughput and low runtime overhead.

The implemented scope and limitations are maintained in [Current Capabilities and Boundaries](https://github.com/areal-project/AReaL-Harness/blob/HEAD/docs/features.md). Core, Runtime, standalone distribution packages, and standard OTLP trajectory export do not depend on Arena; platform adapters can optionally integrate through public interfaces.

## 🖥️ TUI

For details, see the [Client Guide](https://github.com/areal-project/AReaL-Harness/blob/HEAD/docs/guides/clients.md).
