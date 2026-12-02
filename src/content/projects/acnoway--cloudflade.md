---
repo: "ACnoway/cloudflade"
name: "cloudflade"
description: "CF but only dns."
originalDescription: "CF but only dns."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ACnoway/cloudflade"
homepage: "https://cloudfla.de"
language: "HTML"
languages: ["HTML"]
languagePcts: [97]
stars: 51
forks: 5
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-01T12:49:23Z"
lastCommitAt: "2026-12-02T09:27:47Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 16
maintainers: ["ACnoway"]
openGraphImageUrl: "https://opengraph.githubassets.com/54fe8a5c8bb4502c2f063e6336c2eaf5511f0948c682b353df6f98de07d94ac0/ACnoway/cloudflade"
---

# ☁️ CF DNS Panel

A backend-free, zero-dependency Cloudflare DNS management panel that can be deployed as a single HTML file.

---

## ✨ Features

- 🗂 **Zone management** — list all domains under the account and switch between them with one click
- 📋 **DNS record management** — supports A, AAAA, CNAME, MX, TXT, NS, SRV, CAA, PTR, and other types
- ➕ **Add / edit / delete** DNS records; the dynamic form automatically switches fields based on the record type
- 💬 **Notes support** — add a note to each record to make it easier to identify
- 📤 **Export records** — export a domain's complete DNS records in one click, in BIND, CSV, or JSON format
- 🔐 **Two authentication methods** — API Token (recommended) or Global API Key + email
- 📱 **Responsive layout** — usable on both desktop and mobile
- 🚫 **Completely zero dependencies** — inline SVG icons, no external CDN dependencies, no need for Node.js / npm / build tools

---

## 🚀 Quick Start

### 1. Deploy a Worker proxy (to resolve CORS)

Because `api.cloudflare.com` does not allow cross-origin requests from third-party domains, you need to first deploy a Cloudflare Worker as a proxy.

**Worker code:**
