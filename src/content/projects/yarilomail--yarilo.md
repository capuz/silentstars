---
repo: "yarilomail/yarilo"
name: "yarilo"
description: "Yarilo — IMAP/POP3/LMTP and SMTP proxy mail server written in Go"
readmeQualityOk: true
url: "https://github.com/yarilomail/yarilo"
homepage: "https://yarilomail.org"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["go", "golang", "helm", "imap", "imap4", "kubernetes", "mail-server", "maildir", "lmtp", "lmtp-server"]
stars: 5
forks: 2
openIssues: 13
closedIssues: 832
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-05-12T17:52:31Z"
lastCommitAt: "2026-12-17T21:59:15Z"
lastReleaseAt: "2026-05-14T10:49:59Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 69
maintainers: ["0kaba0hub", "0kaba0", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3f769a8ed2b641ba8ac5d569d97c9a7649cff607a49b3f2cfcc3ba34c970396/yarilomail/yarilo"
fundingLinks: ["KO_FI:https://ko-fi.com/yarilomail", "THANKS_DEV:https://thanks.dev/u/gh/yarilomail"]
---

# yarilo

Production-grade IMAP / POP3 / LMTP / ManageSieve / Submission mail server with built-in full-text search, written in Go.
Multi-binary architecture - each protocol component is a separate process. Kubernetes-native via Helm.

**Website:** [yarilomail.org](https://yarilomail.org) · **Docs:** [doc.yarilomail.org](https://doc.yarilomail.org)

---

## Architecture

Yarilo is a **multi-binary** server. Each protocol and infrastructure role is a separate compiled binary - no mode flags, no combined processes. Deployment topology is configured purely through Helm values; the same binaries serve standalone and clustered installations.

**Login pods** - terminate TLS (SNI per-domain), authenticate via passdb, enforce per-user connection limits (warden), pass the raw fd to session pods via SCM_RIGHTS. Stateless; scale independently.

**Session pods** - full mail processing: IMAP / POP3 / LMTP / Sieve / Submission / ManageSieve. Each protocol scales as a separate StatefulSet so IMAP can scale independently of LMTP.

**yarilo-auth** - shared passdb chain (MySQL / Postgres / SQLite / passwd-file / static), auth-token cache, SASL dispatch, master protocol for userdb lookups.
