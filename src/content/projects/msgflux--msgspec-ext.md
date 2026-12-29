---
repo: "msgflux/msgspec-ext"
name: "msgspec-ext"
description: "High-performance settings management and validation library extending msgspec"
readmeQualityOk: true
url: "https://github.com/msgflux/msgspec-ext"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["settings-management", "data-validation"]
stars: 24
forks: 4
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2025-07-22T22:04:05Z"
lastCommitAt: "2026-12-29T13:37:44Z"
lastReleaseAt: "2026-12-27T11:09:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 71
maintainers: ["vilsonrodrigues", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c5c9932fe2c6c276eefd0ff9b4bfc43b95152b4ce8b453a2a54ba91c800a0806/msgflux/msgspec-ext"
---

## Features

- ⚡ **7x faster than pydantic-settings** - Built on [msgspec](https://github.com/jcrist/msgspec)'s high-performance validation
- 🎯 **26 built-in validators** - Email, URLs, IP addresses, MAC addresses, dates, storage sizes, and more
- 🔧 **Drop-in API compatibility** - Familiar interface, easy migration from pydantic-settings
- 📦 **All msgspec types supported** - Full compatibility with [msgspec's rich type system](https://jcristharif.com/msgspec/supported-types.html)
- 🔐 **Type-safe** - Complete type hints and validation
- 📁 **.env support** - Fast built-in .env parser (169x faster cached loads)
- 🎨 **Nested settings** - Support for complex configuration structures
- 🪶 **Zero dependencies** - Only msgspec required

## Installation

Using pip:
```bash
pip install msgspec-ext
```

Using uv (recommended):
```bash
uv add msgspec-ext
```

## Optional JSON guard

Linux x86-64 wheels for GIL-enabled CPython 3.11 through 3.14 include a C
predicate for callers that can reuse plain JSON trees. Other installations
keep the universal wheel. Always provide a fallback.
