---
repo: "loophalt/loophalt"
name: "loophalt"
description: "Loophalt — a lightweight static security scanner that catches hardcoded secrets, SQLi, XSS, command injection, path traversal, weak crypto and more across JS/TS, Python, Go and PHP."
readmeQualityOk: true
url: "https://github.com/loophalt/loophalt"
homepage: "https://frinjo.me/loophole"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["appsec", "code-quality", "code-scanning", "cybersecurity", "devsecops", "python", "sast", "security", "static-analysis", "vulnerability-scanner"]
stars: 44
forks: 59
openIssues: 96
closedIssues: 205
watchers: 0
contributors: 60
recentReleases: 7
createdAt: "2026-10-16T09:35:19Z"
lastCommitAt: "2026-12-05T12:22:39Z"
lastReleaseAt: "2026-12-01T11:25:04Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 90
undervaluedScore: 54
maintainers: ["rootsiemen", "alijan1412572", "darlenestevenson1"]
openGraphImageUrl: "https://opengraph.githubassets.com/65846ae853523bbfeb31b3a1244769236f9e023303881875609cdfd7b672a6d9/loophalt/loophalt"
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
and Dockerfiles, plus Terraform and Kubernetes manifests**. 116 rules, taint tracking, SARIF output — one Python file, no dependencies, no network calls.
It also explains *why* each finding matters, suggests a fix, and can print
mechanical fix suggestions as diffs without ever touching your files.

```bash
python3 loophalt.py scan ./src
# or, with the wrapper on your PATH:
loophalt scan ./src
```
