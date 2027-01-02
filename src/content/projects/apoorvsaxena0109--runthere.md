---
repo: "ApoorvSaxena0109/runthere"
name: "runthere"
description: "Give your coding agent a second computer: run its tests and builds on your other machine"
readmeQualityOk: true
url: "https://github.com/ApoorvSaxena0109/runthere"
homepage: "https://apoorvsaxena0109.github.io/runthere/"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["ai-agents", "claude-code", "cli", "codex", "coding-agents", "developer-tools", "docker", "linux", "macos", "offload"]
stars: 5
forks: 30
openIssues: 40
closedIssues: 129
watchers: 0
contributors: 32
recentReleases: 7
createdAt: "2026-12-23T14:59:59Z"
lastCommitAt: "2027-01-02T10:39:25Z"
lastReleaseAt: "2027-01-01T15:11:39Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 94
undervaluedScore: 81
maintainers: ["ApoorvSaxena0109", "claude", "AtharvKhanna"]
openGraphImageUrl: "https://opengraph.githubassets.com/c196e69712c4b5db9c1e6e3f2c1c05f3fce7258d128f029080e9aab349072494/ApoorvSaxena0109/runthere"
---

English · [繁體中文](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.zh-TW.md) · [简体中文](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.zh-CN.md) · [日本語](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.ja.md) · [Español](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.es.md) · [한국어](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.ko.md) · [Português (Brasil)](https://github.com/ApoorvSaxena0109/runthere/blob/main/i18n/README.pt-BR.md)

### Give your coding agent a second computer

runthere is a command-line tool that lets **your coding agent run builds, tests and training on another computer you own.** Pair the two once with a short code. There is no account, no cloud and no SSH server: the computers talk directly over TLS, and the worker is known by its pinned certificate.

```bash
# on both computers
uv tool install runthere

# on the other computer: shows a pairing code
runthere serve

# on this one: type the code once
runthere pair --ip ADDRESS
```

Then run anything there and get the results back:

```bash
runthere run -o model/ -- python3 train.py
```

Your agent can use it too. Ask:
