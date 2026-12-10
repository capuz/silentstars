---
repo: "lucienPochon/regards"
name: "regards"
description: "Regards: a local-first, open-source email client for Windows, macOS and Linux (Rust, Tauri, React)"
readmeQualityOk: true
url: "https://github.com/lucienPochon/regards"
homepage: "https://regards-two.vercel.app"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [56, 35]
stars: 26
forks: 5
openIssues: 9
closedIssues: 15
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-10-18T13:30:34Z"
lastCommitAt: "2026-12-10T18:43:38Z"
lastReleaseAt: "2026-12-08T16:42:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 49
maintainers: ["lucienPochon", "F4NNIU"]
openGraphImageUrl: "https://opengraph.githubassets.com/5811aabbd049ada6839ebb9c3c490e54d470e2e2095b7fea13883e6e0493f18f/lucienPochon/regards"
---

# Regards

Regards is a local-first, open-source email client for **Windows, macOS and Linux**. It offers a calm, sectioned inbox, done / pin / set aside, snooze, reminders, send later, undo everywhere, and a safe interface for AI agents. It is built with a Rust core, Tauri 2 and React.

**Website:** [regards-two.vercel.app](https://regards-two.vercel.app) ([en français](https://regards-two.vercel.app/fr/))

> **Status: pre-alpha.** It reads, sorts and sends mail every day, but has no signed installers or live tests on real providers yet. What works today:
> - **Accounts:** any IMAP host with a password or app password (kept in the OS credential store), changed in place when it rotates; Microsoft and Google sign-in (OAuth) in builds made with their client ids ([docs/oauth-setup.md](https://github.com/lucienPochon/regards/blob/HEAD/docs/oauth-setup.md)).
> - **Sync:** every folder, newest first and then older mail in the background. New inbox mail arrives by push (IMAP IDLE); the other folders follow within minutes.
