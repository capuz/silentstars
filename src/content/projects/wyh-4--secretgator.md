---
repo: "Wyh-4/secretgator"
name: "secretgator"
description: "Feed the gator, not the cloud. Local-first redaction for logs and configs before they reach an LLM (offline regex + soft privacy, stable placeholders, BYOK streaming analysis)."
readmeQualityOk: true
url: "https://github.com/Wyh-4/secretgator"
homepage: "https://github.com/Wyh-4/secretgator"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [46, 32]
topics: ["byok", "electron", "llm", "logs", "offline", "privacy", "redaction", "secrets", "beginner-friendly", "contributors-welcome"]
stars: 136
forks: 3
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 5
recentReleases: 5
createdAt: "2026-12-12T11:31:22Z"
lastCommitAt: "2027-01-01T11:40:53Z"
lastReleaseAt: "2026-12-23T14:08:44Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "release_machine"]
healthScore: 94
undervaluedScore: 35
maintainers: ["Wyh-4", "Parth7881", "kanalia7355"]
openGraphImageUrl: "https://opengraph.githubassets.com/15f0372728e771799e27ecf1d60de4f54b19aaac9aa734a5ca1c50588688f6b1/Wyh-4/secretgator"
---

# SecretGator

> **Feed the gator, not the cloud.**
> Redact secrets locally, *then* send the safe text to your LLM.

[English](https://github.com/Wyh-4/secretgator/blob/HEAD/README.md) · [简体中文](https://github.com/Wyh-4/secretgator/blob/HEAD/README.zh.md)

### ⬇ [Download for Windows](https://github.com/Wyh-4/secretgator/releases/latest) · [Portable build](https://github.com/Wyh-4/secretgator/releases/latest) · [中文说明](https://github.com/Wyh-4/secretgator/blob/HEAD/README.zh.md)

SecretGator is a local-first desktop app for one very common, very risky moment: you want to paste an
error log into a cloud LLM, but the log contains an API key, an internal IP, a database password or a
customer's phone number.

It replaces those values with typed placeholders (`<API_KEY_1>`, `<IP_ADDRESS_1>`, …) **on your machine,
with no network access**, shows you exactly what changed, and only then — if you explicitly click
analyze — sends the sanitized text to the model **you** configured with **your own** API key.
