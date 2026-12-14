---
repo: "loophalt/loophalt"
name: "loophalt"
description: "Loophalt — a lightweight static security scanner that catches hardcoded secrets, SQLi, XSS, command injection, path traversal, weak crypto and more across JS/TS, Python, Go and PHP."
readmeQualityOk: true
url: "https://github.com/loophalt/loophalt"
homepage: "https://frinjo.me/loophole"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["appsec", "code-quality", "code-scanning", "cybersecurity", "devsecops", "python", "sast", "security", "static-analysis", "vulnerability-scanner"]
stars: 52
forks: 76
openIssues: 75
closedIssues: 375
watchers: 0
contributors: 74
recentReleases: 7
createdAt: "2026-10-16T09:35:19Z"
lastCommitAt: "2026-12-14T09:36:52Z"
lastReleaseAt: "2026-12-01T11:25:04Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 54
maintainers: ["rootsiemen", "laynehedda6", "taniajackline1"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee4e4da2b7970863828e1a32da469c8d5d64b00cba928eac45fa9998ddd8dcf5/loophalt/loophalt"
discussionCount: 0
---

# 🕳️ Loophalt

🌐 **Website:** https://frinjo.me/loophalt · 📦 **Latest release:** [v1.4.0](https://github.com/loophalt/loophalt/releases/tag/v1.4.0)

> **Renamed in v1.4.0:** Loophalt was previously called **Loophole**. Old
> commands (`python3 loophole.py ...`), `.loophole.json` configs and
> `.loopholeignore` files keep working — see the changelog.

This project is tested with BrowserStack.

**Loophalt** is a zero-dependency static security scanner that finds the holes
in your code — hardcoded secrets, SQL injection, XSS, command injection, weak
crypto and more — across **JavaScript/TypeScript, Python, Go, PHP, Ruby, Rust, C#
and Dockerfiles, plus Terraform and Kubernetes manifests**. 137 rules, taint tracking, SARIF output — one Python file, no dependencies, no network calls.
It also explains *why* each finding matters, suggests a fix, and can print
mechanical fix suggestions as diffs without ever touching your files.

```bash
python3 loophalt.py scan ./src
# or, with the wrapper on your PATH:
loophalt scan ./src
```
