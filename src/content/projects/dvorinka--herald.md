---
repo: "Dvorinka/herald"
name: "herald"
description: "Open-source, self-hosted email platform — send/receive API, delivery events, suppressions, signed webhooks. The town crier for your application's mail."
readmeQualityOk: true
url: "https://github.com/Dvorinka/herald"
homepage: "https://herald.tdvorak.dev/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [66, 31]
topics: ["email", "golang", "inbound-email", "open-source", "self-hosted", "ses", "smtp", "transactional-email", "webhooks"]
stars: 12
forks: 4
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-12-08T17:57:08Z"
lastCommitAt: "2026-12-26T20:40:28Z"
lastReleaseAt: "2026-12-13T21:20:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 65
maintainers: ["Dvorinka"]
openGraphImageUrl: "https://opengraph.githubassets.com/8007dec3da8566a24d3b436bbbea8b524d6b61727558562935ac6c61cca4e08c/Dvorinka/herald"
discussionCount: 0
---

**Self-hosted messaging, done properly.** Send and receive transactional email,
raw RFC822 inbound, two-way SMS and MMS conversations, and push notifications
through one Go binary and PostgreSQL. Every inbound message is persisted before
acknowledgement, every outbound send checks suppressions before provider
handoff, and every state transition fans out as a signed Standard Webhooks
event.

## Why herald

- **One binary, one database.** Go + Gin + pgx/v5 + PostgreSQL with embedded
  goose migrations and an embedded React 19 dashboard. No Redis, no external
  queue broker, no second service required.
- **Durability by construction.** Inbound email (`POST /v1/inbound`, port 25
  MX, IMAP, JMAP, Gmail, Graph, provider webhooks) and inbound SMS are stored
  before any 2xx or SMTP 250. Outbound sends honor `Idempotency-Key` and check
  suppressions prior to handoff.
- **Bring your own transport.** Route per domain across SES, SES v2, SMTP
  relays, Postmark, Mailgun, SendGrid, Brevo, Scaleway, Cloudflare Email
  Service, Resend, Mailjet, SparkPost, Azure Communication Services,
  MailerSend, Gmail, Graph, or direct port 25 delivery with warm-up schedules.
