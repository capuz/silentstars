---
repo: "wagoebv/wagoe"
name: "wagoe"
description: "Batteries-included Clojure web framework built on Functional Core / Imperative Shell (FC/IS) — JWT+MFA auth, auto-generated admin UI, background jobs, multi-tenancy, payments, and AI-native scaffolding."
readmeQualityOk: true
url: "https://github.com/wagoebv/wagoe"
homepage: "https://wagoe.org"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [95]
topics: ["batteries-included", "clojure", "functional-core-imperative-shell", "hexagonal-architecture", "htmx", "integrant", "multi-tenancy", "reitit", "web-framework", "clojure-framework"]
stars: 14
forks: 0
openIssues: 1
closedIssues: 25
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-09-24T09:32:38Z"
lastCommitAt: "2026-12-22T12:41:18Z"
lastReleaseAt: "2026-05-04T14:57:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 72
maintainers: ["thijs-creemers", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4e205fd836b117f364b6cdd8f35eebe82026d776d061e9f46819e6fbda6c56a0/wagoebv/wagoe"
discussionCount: 1
---

# Wagoe Framework

**Wagoe** is a batteries-included Clojure web framework that enforces the **Functional Core / Imperative Shell (FC/IS)** pattern: pure business logic in `core/`, side effects in `shell/`, and clean interfaces through `ports.clj` protocols.

**Status: stable since 1.0.** The public surface follows Semantic Versioning: a breaking change needs a major version, after a deprecation of at least one minor release and 90 days. A few libraries are *incubating* — usable, outside that guarantee, and marked as such in `wagoe list modules`. See [Stability](https://wagoe.org/docs/stability.html).

Questions go to [GitHub Discussions](https://github.com/wagoebv/wagoe/discussions); bugs and feature requests to [Issues](https://github.com/wagoebv/wagoe/issues/new/choose).

---

## Install

Install the Wagoe CLI — it handles all prerequisites (JVM, Clojure CLI, Babashka, bbin) automatically:

```bash
curl -fsSL https://get.wagoe.org | bash
```

Fallback if `get.wagoe.org` is unavailable:

```bash
curl -fsSL https://github.com/wagoebv/wagoe/releases/latest/download/install.sh | bash
```

Supports macOS, Debian/Ubuntu, Fedora/RHEL, Arch Linux, and WSL2.
