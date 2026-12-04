---
repo: "viveky259259/falcon"
name: "falcon"
description: "Rust-powered static analysis CLI for Flutter/Dart"
readmeQualityOk: true
url: "https://github.com/viveky259259/falcon"
homepage: "https://falcon.vivekyadav.online"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [68, 29]
topics: ["ai-code-review", "dart", "flutter", "linter", "mcp", "rust", "static-analysis"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-03-18T01:29:59Z"
lastCommitAt: "2026-12-04T20:27:19Z"
lastReleaseAt: "2026-12-03T18:07:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 69
maintainers: ["viveky259259"]
openGraphImageUrl: "https://opengraph.githubassets.com/38cbe67b996e4d974de0c08fce14bdabbe79bb6695746330469fe6c4e07cc200/viveky259259/falcon"
---

# Falcon

**Rust-powered static analysis for Flutter/Dart — designed for AI-generated code.**

Falcon is the only Flutter linter specifically designed to catch the bugs AI tools leave behind — missing dispose() calls, empty catch blocks, unawaited futures, hardcoded credentials, and 60 other rules. It's 10-100x faster than alternatives, scores your code 0-100, and integrates with AI tools via MCP for real-time self-correction.

## Quick Start

```bash
# Install (macOS/Linux, no Rust toolchain needed)
curl -fsSL https://raw.githubusercontent.com/viveky259259/falcon/master/scripts/install.sh | sh

# Or with Rust installed — cargo binstall fetches a prebuilt binary,
# cargo install builds from source
cargo binstall falcon-flutter
cargo install falcon-flutter

# Score your project (2 seconds)
falcon score .

# Review changed Dart files for a PR
falcon review . --base-ref origin/main --format gh

# Full analysis
falcon check .
```

See [Installation](https://github.com/viveky259259/falcon/blob/HEAD/docs/getting-started.md#installation) for platform notes and other package managers.
