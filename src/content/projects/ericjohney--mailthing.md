---
repo: "ericjohney/mailthing"
name: "mailthing"
description: "email server that catches and displays all incoming email"
readmeQualityOk: true
url: "https://github.com/ericjohney/mailthing"
language: "HTML"
languages: ["HTML", "Rust"]
languagePcts: [25, 22]
topics: ["mail", "smtp-server", "developer-tools", "javascript", "typescript"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2018-11-14T00:02:19Z"
lastCommitAt: "2026-11-30T15:17:52Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 70
undervaluedScore: 67
maintainers: ["ericjohney"]
openGraphImageUrl: "https://opengraph.githubassets.com/be032c5541ce7de4727e86a28bf3dbb11313350d77e30100ca203d3a476952f0/ericjohney/mailthing"
---

# Mailthing

A personal catch-all mail server and a Gmail-style web inbox, rebuilt in Rust and React. Mail is durably queued, processed, and displayed from SQLite. The application starts with an empty mailbox; it never substitutes sample messages for database results.

## iOS app

The native [Mailthing iOS app](https://github.com/ericjohney/mailthing/blob/HEAD/ios/README.md) provides a Gmail-style SwiftUI inbox,
conversations, attachments, drafts, and new-message push notifications. It connects
to the same Rust API and private mailbox. See the iOS guide for simulator testing,
APNs configuration, and TestFlight releases.

## Run locally

Install current stable Rust (with `rustfmt` and `clippy`) and Node.js 24. Rust compilation also needs a C compiler; on Debian/Ubuntu, install `build-essential`.

```sh
cp .env.example .env
npm ci
npm run build
cargo run --bin mailthing
```

Open **http://127.0.0.1:9005**. Incoming SMTP listens on **port 2500**. Configure your mailbox name and sending address in **Settings → General**. `MAILBOX_NAME` and `MAILBOX_EMAIL` set the initial defaults only; later changes persist in the database.
