---
repo: "lynchest/MailShift"
name: "MailShift"
description: "Privacy-first mail cleaner for Gmail, Proton and IMAP: local classification, dry-run by default."
readmeQualityOk: true
url: "https://github.com/lynchest/MailShift"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["cli", "email", "gmail", "imap", "local-llm", "newsletter", "privacy", "python"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-13T17:26:25Z"
lastCommitAt: "2026-12-16T16:45:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 51
maintainers: ["lynchest"]
openGraphImageUrl: "https://opengraph.githubassets.com/58a308104790613b5bba9afab4ebc090b07121642d0be81ecebc47676bc25666/lynchest/MailShift"
---

# MailShift

**Privacy-first newsletter & junk mail cleaner for Gmail, Proton Mail, and IMAP providers.**  
Scan and clean your inbox with local heuristic matching or local AI verification (optional LiquidAI d1 decision model, Ollama, or LM Studio). Local by default, interactive confirmation before actions.

---

## Screenshots

### Provider Selection

### Scan Mode and Ollama Model Selection

---

## Features

- **Gmail, Proton Mail and IMAP provider presets**
  - Gmail over SSL with a Google App Password.
  - Proton Mail through Proton Mail Bridge at `127.0.0.1:1143` (paid Proton plan required).
  - Built-in presets for iCloud Mail, Yahoo Mail, Fastmail, Zoho Mail, GMX, and Mail.com (app passwords; Mail.com requires Premium).
  - Any standard IMAP server with the custom provider, with SSL or without SSL.
- **Two scan modes**
  - **Fast**: local keyword matching against `whitelist.json` and `blacklist.json`, no AI needed.
  - **Pro**: local AI verification. With Ollama or LM Studio the fast heuristic runs first and only `SIL` (delete) candidates are sent to the model; with the optional `decision` backend, `LiquidAI/d1-2B` scores every non-protected mail.
