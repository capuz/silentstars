---
repo: "SulimanAbdulrazzaq/dbsc-toolkit"
name: "dbsc-toolkit"
description: "Device Bound Session Credentials (DBSC) for Node.js — middleware that binds session cookies to a hardware TPM key to stop cookie theft, with a Web Crypto polyfill for Firefox & Safari."
readmeQualityOk: true
url: "https://github.com/SulimanAbdulrazzaq/dbsc-toolkit"
homepage: "https://sulimanabdulrazzaq.github.io/dbsc-toolkit/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["authentication", "chromium", "cookie-security", "cookie-theft", "dbsc", "device-bound-session-credentials", "express", "fastify", "hono", "nextjs"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-15T14:02:14Z"
lastCommitAt: "2026-12-24T12:36:41Z"
lastReleaseAt: "2026-05-18T16:59:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 77
undervaluedScore: 49
maintainers: ["SulimanAbdulrazzaq", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5e6e894f1514380f92a4ce926f77b93ff4998ecfc8a26954eb52be585984ca85/SulimanAbdulrazzaq/dbsc-toolkit"
fundingLinks: ["GITHUB:https://github.com/SulimanAbdulrazzaq"]
---

Device Bound Session Credentials for Node.js — one framework-agnostic core with adapters for Express, Fastify, Hono, Next.js, NestJS, Koa, SvelteKit, Electron and raw <code>node:http</code>, plus a Web Crypto polyfill so every browser is covered, not just Chrome. A language-neutral protocol spec with a Node reference implementation.

## The problem

An attacker steals a session cookie — XSS, infostealer malware, a leaked log, a compromised proxy. The moment they have it, they paste it into their own browser and they're you. `HttpOnly` didn't matter. `Secure` didn't matter. Rotating the token only shortens the window; it doesn't close it.

## The solution

DBSC binds the session to a cryptographic key generated on the user's device at login. The cookie is still stealable — but every refresh, and every guarded request, needs a signature from that key. An attacker on another machine has nothing to sign with. The replay 403s.
