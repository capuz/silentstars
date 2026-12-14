---
repo: "BatchLang/Blinter"
name: "Blinter"
description: "Blinter is a linter for Windows batch files. It provides comprehensive static analysis to identify syntax errors, security vulnerabilities, performance issues and style problems."
readmeQualityOk: true
url: "https://github.com/BatchLang/Blinter"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["analysis", "bat", "batch", "batch-file", "batch-script", "batchfile", "cmd", "lint", "linter", "linting"]
stars: 56
forks: 1
openIssues: 0
closedIssues: 54
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2025-09-28T16:01:25Z"
lastCommitAt: "2026-12-14T09:36:34Z"
lastReleaseAt: "2025-09-29T17:58:40Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 99
undervaluedScore: 52
maintainers: ["tboy1337", "dependabot[bot]", "fametrano"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1065879428/cba723b5-f154-44aa-8202-4b378205760e"
fundingLinks: ["GITHUB:https://github.com/tboy1337", "PATREON:https://patreon.com/tboy1337", "BUY_ME_A_COFFEE:https://buymeacoffee.com/tboy1337", "CUSTOM:https://paypal.me/tboy1337"]
discussionCount: 2
---

# Blinter

**Blinter** is a linter for Windows batch files (`.bat` and `.cmd`). It provides static analysis to identify syntax errors, security vulnerabilities, performance issues and style problems. Blinter helps you write safer, more reliable and maintainable batch scripts on Linux, macOS or Windows.

- ✅ **Configurable Options** - Configurable rules, `--verbose`/`--quiet` logging, robust error handling
- ✅ **Unicode Support** - Support for international characters and filenames
- ✅ **Performance Optimized** - Handles large batch files efficiently

## Features ✨

### 🔍 **Rule Categories**
- **Built-in Rules** -- the registry currently ships **195** rules across 5 severity levels (see `blinter.rules.registry.RULE_COUNT`)
- **Error Level (E001-E999)**: Syntax and command errors. E006, an undefined variable, is a warning
- **Warning Level (W001-W999)**: Potential runtime issues and bad practices
- **Style Level (S001-S999)**: Code formatting and readability improvements
- **Security Level (SEC001+)**: Risky operations. SEC006, a hardcoded path, is a style finding
- **Performance Level (P001-P999)**: Optimization opportunities and efficiency improvements
