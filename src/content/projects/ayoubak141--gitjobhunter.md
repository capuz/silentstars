---
repo: "ayoubak141/GitJobHunter"
name: "GitJobHunter"
description: "Your personal, automated job-finding agent that runs on GitHub Actions"
readmeQualityOk: true
url: "https://github.com/ayoubak141/GitJobHunter"
language: "Python"
languages: ["Python"]
languagePcts: [63]
stars: 7
forks: 3
openIssues: 5
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-09-06T13:47:21Z"
lastCommitAt: "2026-12-05T12:25:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 83
undervaluedScore: 51
maintainers: ["ayoubak141", "rustamovsardorxon206-gif"]
openGraphImageUrl: "https://opengraph.githubassets.com/618ca10f91f2e53af96f891f757166ed43c79dad3e4981fcbb615f4ae75045d8/ayoubak141/GitJobHunter"
---

# 💼 GitJobHunter

**Fresh jobs in your Discord every morning.** GitJobHunter is a GitHub Action that checks public job RSS feeds, filters them by your keywords and posts new listings to a Discord channel.

- 🆓 Runs free on GitHub Actions, with no server and no account
- 📡 **Public RSS feeds only, with no scraping**
- 🎯 Keyword include/exclude filters
- 🔁 Remembers what it already sent, so you never get duplicates
- 🧩 Outputs the new jobs as JSON for use in your own workflow steps

**👉 [Generate your workflow in 30 seconds](https://ayoubak141.github.io/GitJobHunter/)**

---

## Quick start

1. In Discord: *Server Settings → Integrations → Webhooks → New Webhook*, copy the URL.
2. In any repo you own (a new private one is fine): *Settings → Secrets and variables → Actions*, add a secret named `DISCORD_WEBHOOK_URL`.
3. Add `.github/workflows/gitjobhunter.yml`:
