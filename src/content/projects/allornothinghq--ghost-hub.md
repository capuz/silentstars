---
repo: "AllorNothingHQ/ghost-hub"
name: "ghost-hub"
description: "Self-hosted digital-footprint cleaner for Unraid -- scan your inbox for every account you've signed up for, check breach exposure, find shadow profiles, and bulk-unsubscribe newsletters. Review-first, Docker ready."
readmeQualityOk: true
url: "https://github.com/AllorNothingHQ/ghost-hub"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["docker", "gmail", "nextjs", "postgres", "privacy", "self-hosted", "typescript", "unraid"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-03T22:38:55Z"
lastCommitAt: "2026-12-29T18:02:00Z"
lastReleaseAt: "2026-12-21T15:27:48Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 54
maintainers: ["aon082910", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/400b0d45675faa19966acc8b16455ee8cb57d1ea7c70aa5480fd7398636b9ed0/AllorNothingHQ/ghost-hub"
---

# Ghost-Hub

A self-hosted digital-footprint cleaner. Connect your mailboxes and Ghost-Hub finds the accounts tied to them, shows which have been in breaches, and helps you clean up, all on your own hardware.

> **Pre-release (0.2).** Yahoo and Gmail have been tried with real mailboxes. Outlook has only been tested against a fake server, so expect rough edges and please report them.

What it does:

- **Finds your accounts.** Connects read-only to Gmail, Outlook and any IMAP mailbox (Yahoo, AOL, iCloud) and reads message headers only, never bodies.
- **Scores the risk.** Each service gets a 0-100 score with a plain explanation, using public breach data.
- **Helps you clean up.** Bulk newsletter unsubscribe and step-by-step account deletion guides. Nothing happens without your approval, and it never deletes an account for you.

Image: [allornothing/ghost-hub](https://hub.docker.com/r/allornothing/ghost-hub) · Source: [AllorNothingHQ/ghost-hub](https://github.com/AllorNothingHQ/ghost-hub)

## Install

**Docker Compose:**
