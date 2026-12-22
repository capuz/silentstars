---
repo: "Artem-Kornilov-pro/decentralized-messenger"
name: "decentralized-messenger"
description: "Decentralized messenger with Ed25519 signatures, append-only log, and Merkle tree snapshots — no blockchain required"
readmeQualityOk: true
url: "https://github.com/Artem-Kornilov-pro/decentralized-messenger"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [51, 46]
topics: ["ed25519", "end-to-end-encryption", "go", "merkle-tree", "messenger", "react", "scylladb", "typescript", "websocket"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-17T15:32:16Z"
lastCommitAt: "2026-12-22T20:12:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 64
undervaluedScore: 17
maintainers: ["Artem-Kornilov-pro"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ab66562b28dbe45d9ef52f54a0dbd155c23c6b250101847d93d7eabbe65f6a7/Artem-Kornilov-pro/decentralized-messenger"
---

# Decentralized Messenger

A messenger that does not ask you to trust its server. Messages are signed and
encrypted in the browser, stored in a tamper-evident log, and checked again by
every reader. The backend is written in Go, the frontend in React and
TypeScript.

## Features

- **Signed messages.** Every message carries an Ed25519 signature made in the
  browser. Private keys never leave it.
- **End-to-end encryption.** Text, photos (up to 10 MiB) and videos (up to
  50 MiB) are encrypted with AES-256-GCM. The server stores only ciphertext.
- **Tamper-evident history.** Entries form a hash chain, and every 100 messages
  are sealed with a Merkle root.
- **Verification on the client.** The browser checks each message it shows, can
  check a whole chat, and can verify a Merkle proof for a single message.
- **Live updates** over WebSocket, with automatic reconnection.
- **Several nodes** can serve the same chats at once without forking the log.
- **English and Russian** interface, light and dark theme, mobile layout.

## Quick start

You need Docker with Compose.
