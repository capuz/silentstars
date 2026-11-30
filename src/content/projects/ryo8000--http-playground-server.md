---
repo: "ryo8000/http-playground-server"
name: "http-playground-server"
description: "A lightweight HTTP playground server for instantly simulating requests and responses—no complex pre-configuration needed."
readmeQualityOk: true
url: "https://github.com/ryo8000/http-playground-server"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["nodejs", "typescript", "express", "playground", "simulation"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 2
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-10-09T22:51:53Z"
lastCommitAt: "2026-11-30T15:18:24Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 76
maintainers: ["dependabot[bot]", "ryo8000"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0c65a53d79890004e3c28087c67e0a5a8122198f2d0bfa397c32113a4740006/ryo8000/http-playground-server"
---

# HTTP Playground Server

A lightweight **HTTP playground server** for instantly simulating requests and responses—no complex pre-configuration needed. Ideal for front-end, QA, or integration testing workflows.

Built with **Node.js** and **Express**.

---

## ⚡ Try It Instantly

### In your browser, with GitHub Codespaces

The badge opens a Codespace with the **HTTP Playground** configuration, which starts the server on port `8000` automatically. Send requests straight from the terminal:

```bash
curl -i localhost:8000/status/503                  # any status code from 200 to 599
curl -i localhost:8000/request                     # what the server received
curl -N "localhost:8000/drip?size=5&interval=500"  # body dripped one byte at a time
curl -sv localhost:8000/reset                      # connection killed with a TCP RST
```

> **Tip**
>
> Use `localhost:8000` from the terminal rather than the forwarded `*.app.github.dev` URL. The forwarded URL goes through an HTTP proxy, which normalizes the connection-level behavior that endpoints like `/reset`, `/keep-alive-cut`, `/truncate`, and `/infinite` exist to demonstrate.
