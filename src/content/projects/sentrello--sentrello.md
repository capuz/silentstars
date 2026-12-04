---
repo: "Sentrello/Sentrello"
name: "Sentrello"
description: "Unified Business Management Platform (UBM)"
readmeQualityOk: true
url: "https://github.com/Sentrello/Sentrello"
homepage: "https://sentrello.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["accounting", "booking", "bookkeeping", "crm", "documentation", "file-sharing", "file-storage", "forms", "helpdesk", "hr"]
stars: 13
forks: 3
openIssues: 3
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-09-28T17:43:35Z"
lastCommitAt: "2026-12-04T19:55:47Z"
lastReleaseAt: "2026-10-04T00:59:34Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 73
undervaluedScore: 46
maintainers: ["jamesconwaydev", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1228874a33c809ac75eca46920a38230467c89958f459d8db195f859b0c9c26c/Sentrello/Sentrello"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/sentrello"]
discussionCount: 0
---

# **Run your whole business on software you actually own.**

  Sentrello is a Unified Business Management Platform (UBM) for small businesses: CRM, Accounting, Booking, Shop, Subscriptions, Projects, Links, Newsletter, Documentation, Storage and SEO.<br>
  Start with the free core. If you need more upgrade to Pro, and add only the modules you need.<br>

### **One Server, One Price, No Per-Person Charge**

---

## Install

On any Linux server with Docker or Podman:

```bash
curl -fsSL https://get.sentrello.com | bash
```

**Podman needs a compose provider** — `dnf install podman-compose`, `apt
install podman-compose`, or `pip3 install podman-compose`. Podman stopped
bundling one, and the installer will tell you the same thing if it is missing.

The installer asks four things — a license key if you have one, a domain, an
administrator email, and whether to send usage reports (the answer is no unless
you change it) — generates its own database password and signing secrets, starts PostgreSQL and the app, and runs
migrations. A few minutes later you have a working instance. Put a reverse proxy
with TLS in front of it and you're done.
