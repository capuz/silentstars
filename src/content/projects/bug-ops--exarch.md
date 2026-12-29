---
repo: "bug-ops/exarch"
name: "exarch"
description: "Secure archive library: TAR/ZIP/7z extraction & creation with CVE protection. Type-safe Rust core, Python/Node.js bindings, zero unsafe code."
readmeQualityOk: true
url: "https://github.com/bug-ops/exarch"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["7z", "archive", "cli", "compression", "extraction", "library", "memory-safe", "napi-rs", "nodejs", "path-traversal"]
stars: 6
forks: 2
openIssues: 29
closedIssues: 1052
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-30T21:12:05Z"
lastCommitAt: "2026-12-29T11:30:29Z"
lastReleaseAt: "2026-03-15T02:49:21Z"
status: "thriving"
tags: ["under_pressure"]
healthScore: 98
undervaluedScore: 80
maintainers: ["bug-ops", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d02193cf2a23bee595f1545173146d1cd61ba393898a3ab291fcb40754ab81c/bug-ops/exarch"
discussionCount: 0
---

# exarch

Memory-safe archive extraction and creation library with Python and Node.js bindings.

> **Important**
>
> **exarch** is designed as a secure replacement for vulnerable archive libraries like Python's `tarfile` and Node.js's `tar-fs`, which have known CVEs with CVSS scores up to 9.4.

## Features

- **Extract, create, list, and verify archives** — Full support for TAR and ZIP (all operations), plus 7z extraction, listing, and verification
- **Encrypted archives** — Reads password-protected ZIP (AES) and 7z archives; the CLI takes the password from a file, a descriptor or a prompt, never argv or the environment
- **Linux sandbox** — `exarch extract --sandbox` adds a Landlock backstop on top of the path checks
- **Format auto-detection** — Falls back to magic-byte inspection when the file extension is absent, unrecognised, or contradicts the file content
- **Security-first design** — Default-deny security model with protection against path traversal, symlink attacks, zip bombs, and more
- **Type-driven safety** — Rust's type system ensures validated paths can only be constructed through security checks
- **Extension allowlists** — Optional `allowed_extensions` filter…
