---
repo: "meshery-extensions/mesheryctl-axi"
name: "mesheryctl-axi"
description: "Agent-ergonomic AXI wrapper around mesheryctl with token-efficient TOON output"
readmeQualityOk: true
url: "https://github.com/meshery-extensions/mesheryctl-axi"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent-friendly", "agentic-cli", "axi", "cli", "toon", "toon-format", "mesheryct"]
stars: 16
forks: 27
openIssues: 5
closedIssues: 38
watchers: 0
contributors: 46
recentReleases: 4
createdAt: "2026-09-11T19:21:43Z"
lastCommitAt: "2026-12-26T11:59:12Z"
lastReleaseAt: "2026-11-16T17:54:24Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 65
maintainers: ["yi-nuo426", "BHAUMIK0711", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1366610375/e5953822-e083-4992-ba90-db0e133f477c"
---

alt="Meshery Logo" width="50%" /></picture></a></p>

# mesheryctl-axi

Agent-ergonomic [AXI](https://axi.md/) wrapper around [`mesheryctl`](https://docs.meshery.io/reference/mesheryctl). Prefer this over raw `mesheryctl` for agent workflows: token-efficient [**TOON**](https://toonformat.dev/) list/view reporting, definitive empty states, structured errors, `help[]` next-step suggestions, and always-non-interactive execution.

Reporting in [TOON](https://toonformat.dev/) — a token-efficient serialization for tabular data — is a founding reason this wrapper exists: agents spend most of their Meshery tokens reading repeated list/view output, so the wrapper reshapes that reporting while leaving design and model content in canonical YAML/JSON.

_The original design and scope [meshery/meshery#20979](https://github.com/meshery/meshery/issues/20979) follows the [`gh-axi`](https://github.com/kunchenguid/gh-axi) pattern by wrapping the human CLI instead of changing it._

## How to Use

To use:

```bash
npx -y mesheryctl-axi
```
