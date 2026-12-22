---
repo: "largerio/secret"
name: "secret"
description: "Self-hosted zero-knowledge encrypted note & file sharing"
readmeQualityOk: true
url: "https://github.com/largerio/secret"
homepage: "https://secret.larger.io"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["encryption", "end-to-end-encryption", "file-sharing", "hono", "privacy", "secret-sharing", "secure-notes", "self-hosted", "svelte", "zero-knowledge"]
stars: 10
forks: 1
openIssues: 0
closedIssues: 16
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-03-30T20:34:24Z"
lastCommitAt: "2026-12-22T12:57:50Z"
lastReleaseAt: "2026-10-23T13:30:42Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 98
undervaluedScore: 72
maintainers: ["louisbels", "dependabot[bot]", "largerio-release-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1196570589/229d3a56-e4b9-4c15-8e4e-b60df7bb3f71"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/largerio"]
---

Type a password or a message, or drop a file: it's encrypted in your browser,
and you get a link that works once. The server never sees what you send.

Secret runs in a single Docker container you host yourself. There are no
accounts and no analytics, and the logs hold no content, keys or IP
addresses. It's an open-source alternative to PrivateBin, OneTimeSecret and
Yopass, built with Svelte 5, Hono and TypeScript.

  &nbsp;
  &nbsp;

## Features

- End-to-end encryption with XChaCha20-Poly1305 in the browser, plus an
  AES-256-GCM layer on the server.
- Text and files: up to 10 files and 500 MB per note, picked, dropped or pasted.
  Files are encrypted and uploaded in chunks, and decrypted straight to disk,
  so a large file never sits in memory.
- Burn after reading, or after a set number of reads, and an expiry from 5
  minutes to 30 days.
- An optional password, stretched with Argon2id. The server checks a proof of
  the password before serving anything: a wrong one spends no read, and the
  fifth deletes the note.
- Padding to a size class, 4 KiB at least, so the server doesn't learn how
  long a note is.
- A delete link, to remove a note before anyone reads it.
