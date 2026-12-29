---
repo: "hacrex/CapScope"
name: "CapScope"
description: "CapScope Persistent container logs, crash snapshots and metrics; one binary, one volume, no external database."
readmeQualityOk: true
url: "https://github.com/hacrex/CapScope"
homepage: "https://cap-scope.vercel.app"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [57, 25]
topics: ["caprover", "coolify", "docker", "docker-compose", "docker-container", "dockerfile", "dockploy", "dozzle-alternative", "kubernetes", "monitoring"]
stars: 22
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-10-28T12:04:16Z"
lastCommitAt: "2026-12-29T17:08:23Z"
lastReleaseAt: "2026-10-31T17:30:04Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 42
maintainers: ["hacrex"]
openGraphImageUrl: "https://opengraph.githubassets.com/3637d96e54602aa9c2d62f6986cee6144abba870cd6b2cec0c657d8afc67c35b/hacrex/CapScope"
---

# CapScope

**Find out what happened before a container disappeared.**

Two containers exited with code 137. Docker recorded an out-of-memory kill for one and a signal for the other. CapScope keeps the events, last log lines and resource samples in SQLite so you can see what happened after both containers are gone.

Open **Crashes** and choose an incident. The **Incident Time Machine** puts lifecycle events, logs, CPU, memory and the latest deploy marker in time order. The crash assessment shows which facts support its conclusion and what to check next. Exit 137 alone leaves the cause unknown.

[Try the two-incident demo](https://github.com/hacrex/CapScope/blob/HEAD/docs/PRODUCT-HUNT-DEMO.md) · [Deploy on Docker](#quick-start) · [Explore the recorder API](https://github.com/hacrex/CapScope/blob/HEAD/docs/RECORDER.md) · [Download v1.0.0](https://github.com/hacrex/CapScope/releases/tag/v1.0.0) · [Upgrade safely](https://github.com/hacrex/CapScope/blob/HEAD/docs/RELEASE.md)

One Go binary with an embedded dashboard. No external database is required.

---
