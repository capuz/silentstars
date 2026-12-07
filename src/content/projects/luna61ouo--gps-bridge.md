---
repo: "luna61ouo/gps-bridge"
name: "gps-bridge"
description: "Standalone GPS receiver for OpenClaw"
readmeQualityOk: true
url: "https://github.com/luna61ouo/gps-bridge"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-26T04:05:02Z"
lastCommitAt: "2026-12-07T10:32:32Z"
status: "thriving"
tags: []
healthScore: 55
undervaluedScore: 19
maintainers: ["luna61ouo"]
openGraphImageUrl: "https://opengraph.githubassets.com/13f6c08de5f5186dcbfe3a2d75f26057d82f26ede719f625670633e646e56b8d/luna61ouo/gps-bridge"
---

# gps-bridge

A standalone, open-source encrypted GPS bridge for [OpenClaw](https://github.com/openclaw).

`gps-bridge` receives AES-256-GCM encrypted GPS coordinates from a companion phone app via a WebSocket relay, stores them locally, and exposes them to OpenClaw skills. All traffic is end-to-end encrypted — the relay server never sees plaintext data.

---

## How it works

```
Phone App
  │  (X25519 + AES-256-GCM encrypted GPS)
  ▼
gps-relay  ←── WebSocket relay (zero-storage, forwards only)
  │
  ▼
gps-bridge connect  ←── running on your computer
  │  (decrypts and stores in SQLite)
  ▼
gps-bridge latest  ←── called by OpenClaw skill
```

- The relay server only forwards encrypted messages — it never stores or reads any data.
- Only your computer (running `gps-bridge connect`) can decrypt the GPS data.
- Open-source code on both sides means you can verify this yourself.

---

## Requirements

- Python 3.10+
- Linux / macOS / Windows
- **Phone app:** claw GPS Tracker (required — this is the sender side)

---

## Phone App

gps-bridge receives encrypted GPS data from the **claw GPS Tracker** app on your phone. You must install the app first.
