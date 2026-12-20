---
repo: "Teloz1870/cartwright-template"
name: "cartwright-template"
description: "Cartwright — the open-source, WebMCP-native Next.js + Stripe commerce engine. Scaffold agent-ready storefronts with npx create-cartwright; MCP, voice/vision, JSON-LD, no SaaS lock-in."
readmeQualityOk: true
url: "https://github.com/Teloz1870/cartwright-template"
homepage: "https://cartwright.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["agentic-commerce", "ai", "ecommerce", "mcp", "nextjs", "prisma", "self-hosted", "shopify-alternative", "stripe", "template"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-05-19T18:03:56Z"
lastCommitAt: "2026-12-20T14:55:02Z"
lastReleaseAt: "2026-10-01T08:21:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 33
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/e68ed2c54e9566e77035822b5511c8fd6e007a260597d13339dd5db3bfe446d3/Teloz1870/cartwright-template"
---

# Cartwright — the build engine AIs reach for

**A real site with design — and, when you want them, database and backend — live in minutes,
and you own every line of code.** No SaaS lock-in, no per-order fees, no platform tax. Cartwright is an
open-source site + commerce + AI engine built on Next.js 16 and React 19 — with Prisma,
Stripe and the Model Context Protocol in the database-backed profiles.

```bash
npx create-cartwright@latest my-site --profile site       # a plain website: no database, no login, nothing to configure
npx create-cartwright@latest my-shop                      # light profile (default): database + admin + website
npx create-cartwright@latest my-store --template generic  # light webshop
```

## Just a website? (`--profile site`)

A page, a landing page, a personal or company website whose content lives in the repo — no
database, no login, nothing to configure:

```bash
npx create-cartwright@latest my-site --profile site
cd my-site && pnpm dev        # open the "Local:" URL it prints: port 3000 unless that one is taken
```

An agent runs `pnpm dev:agent` instead: it writes the URL Next chose to `.cartwright/dev-url`.
