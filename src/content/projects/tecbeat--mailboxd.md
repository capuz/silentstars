---
repo: "tecbeat/mailboxd"
name: "mailboxd"
description: "Self-hosted email archiving in Rust: Multi-account IMAP, full-text search, RBAC, OIDC, and an embedded WebUI."
readmeQualityOk: true
url: "https://github.com/tecbeat/mailboxd"
homepage: "https://git.teccave.de/tecbeat/mailboxd/-/wikis/Home"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [62, 37]
topics: ["imap", "imap-client", "jmap", "jmap-client", "mail", "mail-server", "mailbox", "oidc", "oidc-client", "rbac"]
stars: 8
forks: 1
openIssues: 4
closedIssues: 18
watchers: 0
contributors: 17
recentReleases: 10
createdAt: "2026-09-25T16:57:01Z"
lastCommitAt: "2026-12-16T14:25:38Z"
lastReleaseAt: "2026-10-22T15:45:04Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 63
maintainers: ["tecbeat"]
openGraphImageUrl: "https://opengraph.githubassets.com/80aa9d9ea6361218af00625b45dad50626621361506143acb2ed8276b3818827/tecbeat/mailboxd"
---

# Mailboxd

**Self-hosted email archiving in Rust — multi-account IMAP, full-text search, RBAC, OIDC, and an embedded WebUI.**

---

mailboxd is a self-hosted email archiving server built in Rust and a fork of Bichon by rustmailer.com. It concurrently downloads mail from any number of IMAP accounts (password or OAuth 2.0), deduplicates content via BLAKE3, indexes everything with Tantivy full-text search, and stores raw message content in an embedded, content-addressed blob store with Zstd compression. Access is via a documented REST API and an embedded React WebUI localised into 18 languages. Distributed under AGPL-3.0-or-later.

## Contents

- [Quick Start](#quick-start)
- [Prerequisites](#prerequisites)
- [Features](#features)
- [Configuration](#configuration)
- [Stack](#stack)
- [Development](#development)
- [FAQ](#faq)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## Quick Start

```bash
docker compose up -d
```
