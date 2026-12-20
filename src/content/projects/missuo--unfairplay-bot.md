---
repo: "missuo/unfairplay-bot"
name: "unfairplay-bot"
description: "Private Telegram bot and API that downloads App Store IPAs with ipatool and decrypts them with UnfairPlay"
readmeQualityOk: true
url: "https://github.com/missuo/unfairplay-bot"
language: "Go"
languages: ["Go"]
languagePcts: [94]
stars: 132
forks: 18
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-28T12:17:29Z"
lastCommitAt: "2026-12-20T14:51:08Z"
status: "newborn"
tags: []
healthScore: 77
undervaluedScore: 24
maintainers: ["github-actions[bot]", "missuo"]
openGraphImageUrl: "https://opengraph.githubassets.com/89de65747935e6743fcc67014d711ce37b40779d85ec9514763c1c489d694e91/missuo/unfairplay-bot"
---

# unfairplay-bot

A private Telegram bot and HTTP service that takes an App Store `bundle_id`
or `app_id`,
downloads the build the App Store serves right now with
[ipatool](https://github.com/majd/ipatool), decrypts it with
[UnfairPlay](https://github.com/DrWhax/unfairplay), and returns a signed,
expiring download link.

Use it only with apps your account lawfully acquired. Decrypted IPAs and the
links to them are private.

## How it works

- **Tasks.** `POST /v1/tasks` creates a task. Up to 3 tasks run at once
  (`UNFAIRPLAY_BOT_CONCURRENCY`); the rest wait in FIFO order and report their
  queue position. Decryption is limited separately
  (`UNFAIRPLAY_BOT_DECRYPT_CONCURRENCY`, default 1).
- **Progress.** Stages are `queued → downloading → patching →
  waiting_decrypt → decrypting → finalizing → ready` (or `failed` /
  `canceled`). While downloading, the task reports bytes, total, percent,
  speed, and ETA. Follow it with `GET /v1/tasks/{id}/events` (Server-Sent
  Events) or poll `GET /v1/tasks/{id}`.
