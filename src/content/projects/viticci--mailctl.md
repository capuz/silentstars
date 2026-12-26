---
repo: "viticci/mailctl"
name: "mailctl"
description: "Apple Mail from Terminal and AI apps on macOS: read, search, organize, and save drafts. Never sends."
readmeQualityOk: true
url: "https://github.com/viticci/mailctl"
homepage: "https://www.macstories.net"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["apple", "apple-mail", "cli", "email", "macos", "mcp"]
stars: 42
forks: 4
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-12-19T09:10:38Z"
lastCommitAt: "2026-12-26T10:29:32Z"
lastReleaseAt: "2026-12-26T10:22:38Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 26
maintainers: ["viticci", "cclements"]
openGraphImageUrl: "https://opengraph.githubassets.com/71ff1ff651e1156b0eca7bab07f600e2207bba215a788b526840306a3e14ffe6/viticci/mailctl"
---

# MailCTL

MailCTL gives you – and your AI agents – full control of Apple Mail on your Mac. You can read, search, and organize your mail from Terminal, connect it to Claude, Codex, Grok Build, Antigravity, and other AI apps, and let them save drafts for you to review.

I built MailCTL because I wanted my agents to work with the mail that's already on my Mac: every account I've added to Apple Mail, plus the categories, summaries, and time-sensitive markers Apple Intelligence adds to it. I didn't want to hand my email to yet another service to get there. MailCTL reads Mail's own database on your Mac (without ever changing it) and asks Mail itself to make changes, so archiving a message or saving a draft from Terminal works just like doing it in Mail.

**MailCTL never sends email.** Agents can write drafts, but you're the one who reads them and hits Send in Mail.

Everything goes through **MailCTL Capability Host**, a small signed app that holds the macOS permissions. You grant access to that one app, and Terminal, scripts, and AI apps all use it. None of them need permissions of their own.
