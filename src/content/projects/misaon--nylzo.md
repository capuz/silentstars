---
repo: "misaon/nylzo"
name: "nylzo"
description: "Share passwords, notes and files through end-to-end encrypted links that expire after a set time or number of opens. Self-hostable Go server, web client and CLI."
readmeQualityOk: true
url: "https://github.com/misaon/nylzo"
homepage: "https://nylzo.com"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [51, 40]
topics: ["cli", "client-side-encryption", "cryptography", "encryption", "file-sharing", "golang", "privacy", "secret-sharing", "security", "self-hosted"]
stars: 9
forks: 0
openIssues: 7
closedIssues: 42
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-21T12:18:07Z"
lastCommitAt: "2026-12-02T09:29:26Z"
lastReleaseAt: "2026-10-29T16:57:27Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 60
maintainers: ["misaon", "nylzo-dependency-updates[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6eb78fc0578c6867fc8cc74222d14ae1a37dcb6a50ce38da72118fe889dfcba2/misaon/nylzo"
discussionCount: 0
---

Send a password, private note, or file through an encrypted link.<br>
  Nylzo encrypts it on your device. You choose when the link expires and how many times it opens.

## Features

- Text up to 100 KiB and files up to 5 MiB, encrypted on your device before upload.
- Links expire after at most 7 days and after the number of opens you set. Add a passphrase, cancel a link you sent, or let the recipient delete the message.
- One Go binary holds the `nylzo` CLI and the web client, and runs the server on Linux and macOS with SQLite and file storage.
- An instance's operator can sign in to `/admin` with a passkey to see visit and message counts, server load and refused clients. The server counts visits itself, without cookies or stored IP addresses.
- Signed releases with build provenance and reproducible archives. `nylzo verify-client` compares the web client an instance serves with the signed release.
