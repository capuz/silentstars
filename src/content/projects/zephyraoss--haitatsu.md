---
repo: "zephyraoss/haitatsu"
name: "haitatsu"
description: "A simple, fully-featured, single executable email server built for platforms."
readmeQualityOk: true
url: "https://github.com/zephyraoss/haitatsu"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 19
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-21T23:50:04Z"
lastCommitAt: "2026-12-25T03:54:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 40
maintainers: ["addidotlol"]
openGraphImageUrl: "https://opengraph.githubassets.com/7329aeb2d213e50173bc81f262882dc6b0c0d3b755a81821f1fd67d3be39c62e/zephyraoss/haitatsu"
---

# Haitatsu

> **Important**
>
> Haitatsu has moved to Tangled, https://tangled.org/stampless.org/haitatsu <br/>
> Please make changes and issues on Tangled.

Haitatsu is a simple email server written in Go. It receives and stores mail, exposes IMAP and SMTP submission for clients, and provides a REST API for trusted backend services to manage mailboxes and messages.

## Features

- IMAP4rev1 with stable per-folder UIDs, IDLE push, server-side SEARCH, MOVE, UIDPLUS, ESEARCH, SPECIAL-USE, LIST-STATUS, and label folders under `Labels/`
- SMTP inbound with SPF, DKIM, DMARC (relaxed and strict alignment), DNSBL, sender allow/block lists, per-IP connection and rate limits
- SMTP submission with PLAIN and LOGIN auth, DKIM signing, Bcc stripping, per-mailbox outbound limits, send-as for routed aliases, and direct delivery to recipients hosted on the same server without going through the relay
- Domain-level transactional sending through the REST API, with no backing mailbox
- Relay delivery with exponential backoff over roughly two days, permanent failure notifications
- REST API with cursor pagination, constant-time service token auth
- TLS from automatic ACME certificates (HTTP-01,…
