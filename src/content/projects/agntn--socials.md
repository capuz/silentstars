---
repo: "agntn/socials"
name: "socials"
description: "Posts, threads and accounts from X, Reddit, Bitcointalk, Stacker News and Hacker News through one provider interface"
readmeQualityOk: true
url: "https://github.com/agntn/socials"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 62
forks: 6
openIssues: 5
closedIssues: 49
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-10T13:27:35Z"
lastCommitAt: "2027-01-01T11:42:55Z"
lastReleaseAt: "2026-12-24T15:40:10Z"
status: "newborn"
tags: ["hidden_gem", "funded"]
healthScore: 95
undervaluedScore: 39
maintainers: ["aeitwoen", "oritwoen", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d2489cb2d3933d95d209dfd7b65ec4c3a56b920aba5b8c0a435b5747a355db3/agntn/socials"
fundingLinks: ["GITHUB:https://github.com/oritwoen"]
---

# @agntn/socials

🗣️ Nine platforms, fifteen sources, zero API keys. You paste a link to a post, a thread or a profile, you get it back as text.

## Why?

X wants a paid key for one post. Reddit answers JSON with a 403 and its feeds with a rate limit. Bitcointalk has no API at all, only HTML in Windows-1252 that swears it's ISO-8859-1. Give that to an agent and the session goes into scraping.

This library knows which door is open on each platform. When one is shut, it tries the next. Public Telegram channels come from their t.me previews by default. A Telegram Desktop export needs no network at all.
