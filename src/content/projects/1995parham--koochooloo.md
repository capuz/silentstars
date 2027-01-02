---
repo: "1995parham/koochooloo"
name: "koochooloo"
description: "Self-hosted URL shortener in Go — custom aliases, expiring links, click counts, user accounts, RBAC, OIDC SSO and an embedded admin panel"
readmeQualityOk: true
url: "https://github.com/1995parham/koochooloo"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["url-shortener", "golang", "golang-application", "golang-examples", "learning-by-doing", "learn-to-code", "learn-go-by-simple-demo", "admin-dashboard", "echo", "gorm"]
stars: 91
forks: 5
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2020-01-13T04:42:49Z"
lastCommitAt: "2027-01-02T10:40:15Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 46
maintainers: ["1995parham", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/233512608/df0bca00-6e21-11eb-8862-c2a6203694bb"
---

# koochooloo

Koochooloo (کوچولو) means tiny in Persian. It is a URL shortener that you run yourself: it makes a long address short, sends visitors on, and counts the clicks. It is one Go program with its admin panel inside, and it starts with no other service.

- 🔗 **Short links your way.** A random key of six characters, or a name that you choose, with an end date if you want one.
- 📊 **Clicks counted** for each link.
- 🖥️ **An admin panel inside the program**, at `/admin`. There is nothing else to host.
- 👥 **Accounts with three roles**, a login with a password or with OpenID Connect (Keycloak, for example), and API keys for your other services.
- 🗄️ **SQLite, PostgreSQL or MySQL.** SQLite is the default and needs no setup.
- 🔭 **Prometheus metrics and OpenTelemetry traces.**

## Quick start

**1. Build it.** You need [Go](https://go.dev/dl/). The panel is already built, so you don't need Node.js.

```bash
git clone https://github.com/1995parham/koochooloo.git
cd koochooloo
go build ./cmd/koochooloo
```

**2. Make the database and your account.** The second command asks for a password.
