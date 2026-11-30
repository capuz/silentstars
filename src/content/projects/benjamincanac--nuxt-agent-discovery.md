---
repo: "benjamincanac/nuxt-agent-discovery"
name: "nuxt-agent-discovery"
description: "Make your Nuxt site legible to AI agents: markdown negotiation, llms.txt, discovery documents"
readmeQualityOk: true
url: "https://github.com/benjamincanac/nuxt-agent-discovery"
homepage: "https://nuxt-agent-discovery.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "nuxt", "nuxt-module"]
stars: 18
forks: 3
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-04-23T10:15:38Z"
lastCommitAt: "2026-11-30T14:14:42Z"
lastReleaseAt: "2026-09-16T13:21:05Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["benjamincanac", "renovate[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/512c630a2163f40f85ce5b8c2642fa0771d71930158d980ad685c580b41f8be5/benjamincanac/nuxt-agent-discovery"
---

# nuxt-agent-discovery

Markdown content negotiation, CDN-level rewrites, and discovery documents for AI agents on Nuxt documentation sites.

## Features

- `Accept` / User-Agent content negotiation with real q-value parsing (RFC 9110)
- Vercel Build Output routes so prerendered pages negotiate at the edge, and a Nitro middleware for dev and every host where Nitro serves the pages itself
- Correct `Vary` and `Link` headers on both halves of a negotiated page, CDN-served files included
- A raw markdown route driven by a pluggable content adapter: `@nuxt/content` built in, comark through a factory, or your own
- A `nuxt-llms` bridge: adapter-backed sections and the full document come from the content adapter, hand-written links stay yours, plus the details section `nuxt-llms` has no field for
- Markdown error bodies with recovery links for agents hitting a 404
- `/.well-known/api-catalog` (RFC 9727), an optional MCP server card, and Agent Skills under `/.well-known/skills/`
- `/sitemap.md`, a markdown index of every page, grouped into sections you control
- `robots.txt` AI policy generated from the same user-agent list negotiation matches
- `listAgentPages()`, `getAgentDocument()`…
