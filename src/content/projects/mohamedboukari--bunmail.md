---
repo: "mohamedboukari/bunmail"
name: "bunmail"
description: "Self-hosted email API for developers  free alternative to SendGrid/Resend"
readmeQualityOk: true
url: "https://github.com/mohamedboukari/bunmail"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bun", "dkim", "docker", "elysia", "email", "email-api", "nodemailer", "rest-api", "self-hosted", "sendgrid-alternative"]
stars: 39
forks: 4
openIssues: 1
closedIssues: 228
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-03T14:41:41Z"
lastCommitAt: "2026-12-24T12:34:28Z"
lastReleaseAt: "2026-07-19T10:40:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 49
maintainers: ["mohamedboukari", "dependabot[bot]", "arthurvanl"]
openGraphImageUrl: "https://opengraph.githubassets.com/891c2e0f90e74cde6fbb0b521228667d271d3f1931a6448bd3fc8782d1895491/mohamedboukari/bunmail"
discussionCount: 0
---

# BunMail

> **Send transactional email from your own server.** No subscriptions. No per-email pricing. No vendor lock-in.

A self-hosted alternative to SendGrid, Resend, and Postmark: built in TypeScript on Bun + Elysia, with a REST API, web dashboard, DKIM signing, an email queue with retries, webhooks, templates, inbound SMTP, and Gmail-style trash. Ships in a single Docker container.

## Why BunMail?

| | BunMail | SendGrid / Resend | Postal | Mailcow |
|---|---|---|---|---|
| **Self-hosted** | ✅ | ❌ | ✅ | ✅ |
| **Free** | ✅ MIT | $20/mo+ | ✅ MIT | ✅ |
| **API-first** | ✅ | ✅ | ✅ | ❌ (mail hosting) |
| **One container** | ✅ | n/a | ❌ (multiple services) | ❌ (heavy stack) |
| **Modern stack** | Bun + Elysia + Drizzle | n/a | Ruby + RabbitMQ | PHP + many services |
| **Web dashboard** | ✅ | ✅ | ✅ | ✅ |
| **Templates** | ✅ | ✅ | ❌ | ❌ |
| **Inbound SMTP** | ✅ | $$ | ✅ | ✅ |

BunMail targets developers who want a **programmatic transactional email API** and nothing else: Postal is heavier, Mailcow targets full mail-server hosting with end-user webmail, and the SaaS options charge per email.
