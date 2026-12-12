---
repo: "Govcraft/missive"
name: "missive"
description: "A fast, self-hostable webmail client built with Rust and the JMAP protocol"
readmeQualityOk: true
url: "https://github.com/Govcraft/missive"
homepage: "https://github.com/Govcraft/missive"
language: "Rust"
languages: ["Rust", "HTML"]
languagePcts: [66, 31]
topics: ["axum", "email", "email-client", "htmx", "jmap", "rust", "self-hosted", "stalwart", "webmail"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-03-10T02:16:58Z"
lastCommitAt: "2026-12-12T18:44:44Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 46
maintainers: ["rrrodzilla"]
openGraphImageUrl: "https://opengraph.githubassets.com/529e0af4d44272b0f4a212f987327c63a73d125493090fe3afad8cdcdcc7f110/Govcraft/missive"
fundingLinks: ["GITHUB:https://github.com/Govcraft"]
---

A personal information manager built with Rust that ships as a single binary.<br>
  Works with any JMAP-compliant mail server. No JavaScript framework required.

---

## Overview

Missive is a self-hostable PIM suite -- mail, calendar, and contacts -- that runs as a single binary with all assets embedded. It communicates with your mail server over [JMAP](https://jmap.io/) (RFC 8620), the modern successor to IMAP, and renders a responsive UI entirely server-side with HTMX. The result is a fast, lightweight frontend with no client-side JavaScript framework, no build-time asset pipeline to maintain, and no external file tree to deploy.

Missive is built on [acton-service](https://govcraft.github.io/acton-service/), a production-ready Rust backend framework that provides type-enforced API versioning, automatic health/readiness endpoints, structured logging, session management, and SSE broadcasting out of the box. Built and tested against [Stalwart Mail Server](https://stalw.art/), Missive works with any JMAP-compliant server.

## Features

Missive provides a complete webmail experience with calendar and contacts, installable as a progressive web app on desktop and mobile.
