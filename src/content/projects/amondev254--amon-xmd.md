---
repo: "amondev254/AMON-XMD"
name: "AMON-XMD"
description: "⚡ AMON-XMD: Next-gen multi-device WhatsApp bot engineered for speed, automation, and seamless group control. Built in 🇰🇪 by Amon."
readmeQualityOk: true
url: "https://github.com/amondev254/AMON-XMD"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-20T09:24:58Z"
lastCommitAt: "2026-12-24T10:46:40Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 46
maintainers: ["amondev254"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1465229110/efd0a76c-cd17-4b6b-9b66-db6cde82daaa"
---

---

### ⚡ What it is

**AMON-XMD** is a self-hosted WhatsApp bot. It works on multi-device and runs on your own number.

### 🚀 Start in 3 steps

1. **Fork** the repo.
2. **Put the bot on your host** (panel, Render, Railway, Koyeb, Heroku, or VPS).
3. **Link your number from the terminal** (best way — session ID websites keep crashing):

```bash
npm install
npm start
```

When you see `> Your number:`, type your full number with country code (example `254712345678`). Copy the pairing code. On your phone open WhatsApp → **Linked devices** → **Link a device** → **Link with phone number instead**, then type the code.

You can also use env `SESSION` or `session.json` if you already have a session ID. If your host has no terminal, set env `PAIRING_NUMBER` to your number and read the pairing code in the logs.

---

### 🧪 Terminal deployment (no session website)

Session ID websites keep crashing. Use this method instead.

1. Fork `amondev254/AMON-XMD` and open your host (panel, Render, Railway, Koyeb or VPS).
2. Open the terminal or SSH in.
3. Install and start:

```bash
npm install
npm start
```
