---
repo: "babakzy/linkvoices"
name: "linkvoices"
description: "Send crypto invoices for free with no extra fee"
readmeQualityOk: true
url: "https://github.com/babakzy/linkvoices"
homepage: "https://linkvoices.com"
language: "Vue"
languages: ["Vue"]
languagePcts: [88]
topics: ["cryptocurrencies", "nuxt", "nuxt3", "supabase", "vue", "vue3"]
stars: 6
forks: 3
openIssues: 13
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2024-07-13T13:33:25Z"
lastCommitAt: "2026-12-29T15:42:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 53
undervaluedScore: 43
maintainers: ["babakzy", "magixx259"]
openGraphImageUrl: "https://opengraph.githubassets.com/879c891f2c581ab316b10642d9eaf4e871f4ae570d88769f6fd55152c754f5ca/babakzy/linkvoices"
---

# Linkvoices - Crypto Invoice Generator

**Crypto invoices with Supabase-backed auth and a database-driven blog**

## Overview

Linkvoices lets you create and share crypto invoices (BTC, ETH, USDT, DAI), manage wallets, and publish blog posts stored in Postgres. Authentication and data use Supabase with Row Level Security.

## Features

- Multi-currency invoices with shareable public URLs (`invoice_uuid`)
- Wallet addresses on user profiles
- Blog stored in Supabase (`blog_posts`), optional seed from `content/*.md`
- Auth activity logging (`user_activity`) for backend/analysis use only
- Responsive UI with Tailwind CSS and shared Vue components; see [`docs/DESIGN_SYSTEM.md`](https://github.com/babakzy/linkvoices/blob/HEAD/docs/DESIGN_SYSTEM.md)

## Quick start

**Prerequisites:** Node.js 22+, pnpm 9.x, a Supabase project.

1. **Clone and install**

   ```bash
   git clone https://github.com/babakzy/linkvoices.git && cd linkvoices
   pnpm install
   ```

2. **Environment** — copy [`.env.example`](https://github.com/babakzy/linkvoices/blob/HEAD/.env.example) to `.env` and fill in your values:

   ```bash
   cp .env.example .env
   ```
