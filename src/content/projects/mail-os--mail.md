---
repo: "mail-os/mail"
name: "mail"
description: "A performant & secure SMTP server implementation, designed for self-hosting email infrastructure."
readmeQualityOk: true
url: "https://github.com/mail-os/mail"
language: "Zig"
languages: ["Zig"]
languagePcts: [71]
topics: ["cli", "library", "smtp-server", "zig", "mail-server", "imap", "pop3"]
stars: 11
forks: 1
openIssues: 26
closedIssues: 176
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-10-24T02:33:07Z"
lastCommitAt: "2026-12-29T05:38:18Z"
lastReleaseAt: "2026-08-13T17:48:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 96
undervaluedScore: 71
maintainers: ["chrisbbreuer", "glennmichael123"]
openGraphImageUrl: "https://opengraph.githubassets.com/21e10fdec7ce9308b473f24c850ba6a910f3093b25d1c9a8cb70a22aa694eb75/mail-os/mail"
---

# Mail

A performant and secure mail server implementation written in Zig, designed for self-hosting email infrastructure. Supports SMTP, IMAP, POP3, CalDAV/CardDAV, ActiveSync, and more.

## Features

### Core Protocols

- **SMTP** (RFC 5321): Full ESMTP with SIZE, 8BITMIME, PIPELINING, AUTH (PLAIN, LOGIN), STARTTLS
- **IMAP** (IMAP4rev1): 24 commands, folder management, search, flags
- **POP3**: Standard mailbox retrieval
- **CalDAV/CardDAV**: Calendar and contact sync
- **ActiveSync**: Mobile device sync
- **ManageSieve**: Server-side mail filtering
- **Milter**: Mail filter protocol support

### Enterprise Features

- **Multi-Tenancy**: Complete tenant isolation with four tiers, resource limits, and REST API
- **Cluster Mode**: Leader election, distributed state, automatic failover, health monitoring
- **Machine Learning Spam Detection**: Built-in ML-based spam filtering
- **DKIM/SPF/DMARC/ARC/BIMI**: Full email authentication suite
- **DANE & MTA-STS**: Transport security enforcement
- **ACME**: Automatic certificate management
- **Webhook Notifications**: HTTP POST on incoming mail events
- **WebSocket**: Real-time notifications
