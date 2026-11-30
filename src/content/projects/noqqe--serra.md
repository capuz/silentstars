---
repo: "noqqe/serra"
name: "serra"
description: "Personal Magic: The Gathering Collection Tracker"
readmeQualityOk: true
url: "https://github.com/noqqe/serra"
language: "Go"
languages: ["Go"]
languagePcts: [78]
topics: ["magic-the-gathering", "magic", "mtg", "mongodb", "golang", "finance"]
stars: 30
forks: 7
openIssues: 1
closedIssues: 23
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2021-12-27T09:54:03Z"
lastCommitAt: "2026-11-30T15:18:00Z"
lastReleaseAt: "2022-12-06T14:10:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 56
maintainers: ["noqqe"]
openGraphImageUrl: "https://opengraph.githubassets.com/dffaeedaebf26ab2ff1951ea364c521ae56ff0b3797c3881a3128168de1d04e8/noqqe/serra"
---

# serra

**A fast, self-hosted *Magic: The Gathering* collection tracker for your terminal.**

Track what you own, what it's worth, and how its value moves — powered by
[Scryfall](https://scryfall.com), stored in [MongoDB](https://mongodb.com).

---

Serra started as a holiday project in winter 2021/2022, out of frustration with
collection tracker websites that are a pain to use, want ~$10 a month, and
still don't have the features I want.

* 📈 **Price tracking** — full history per printing, owned or not
* 🔍 **Query & filter** your cards by set, color, rarity, type, legality, …
* 📊 **Statistics** over your whole collection
* 🚀 **Tops & flops** — what gained and lost the most value
* 🌐 **Tiny web UI** on top of the same data
* 🗂️ **Per-copy detail** — finish, language and condition tracked separately

> **Note**
>
> Condition and language are stored as-is — serra does not validate them
> against a fixed enum.

## Quickstart

**1. Install**

```bash
brew install noqqe/tap/serra          # macOS
```

Linux/BSD/Windows binaries: [releases](https://github.com/noqqe/serra/releases).

**2. Spin up a database**

```bash
docker run -d -p 27017:27017 --name mongo mongo:8
```
