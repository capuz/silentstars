---
repo: "arkorlab/upwind"
name: "upwind"
description: "Open-source Next.js Adapter for natively self-hosting Next.js on Cloudflare, with highest compatibility in the industry"
readmeQualityOk: true
url: "https://github.com/arkorlab/upwind"
homepage: "https://www.stayingupwind.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["nextjs", "cloudflare", "cloudflare-workers", "vercel", "vercel-alternative"]
stars: 128
forks: 4
openIssues: 4
closedIssues: 2
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-09-24T08:43:39Z"
lastCommitAt: "2026-12-15T16:47:34Z"
lastReleaseAt: "2026-12-11T05:18:14Z"
status: "thriving"
tags: []
healthScore: 84
undervaluedScore: 31
maintainers: ["k-taro56", "soleil-colza"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1385087566/eb83876d-6d61-42bc-99ac-c4aadbd10ab9"
---

# Upwind

**Run your Next.js app on your own Cloudflare account, or on any Node.js server.**

Upwind turns the `next build` you already run into one self-contained deployment, and serves it. No fork of Next.js, no rewrite of your app.

**[Documentation](https://www.stayingupwind.com/docs)** · [Quick start](#quick-start) · [Deploy](#deploy) · [What it serves](#what-it-serves) · [Packages](#packages) · [FAQ](#faq)

**English** · [日本語](https://github.com/arkorlab/upwind/blob/HEAD/README.ja.md)

## What is it for?

Deploying Next.js to Vercel just works, because Vercel knows how to turn a `next build` into a running site: which pages are plain files, which need a server, where the cache lives, how middleware runs. Anywhere else, something has to do that job. **Upwind is that something**, built on Next.js's own official [Adapter API](https://nextjs.org/docs/app/api-reference/adapters) rather than on a fork.

Reach for it when you want:
