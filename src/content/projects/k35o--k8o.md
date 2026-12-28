---
repo: "k35o/k8o"
name: "k8o"
description: "This is my site."
originalDescription: "This is my site."
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/k35o/k8o"
homepage: "https://k8o.me"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [60, 35]
stars: 6
forks: 0
openIssues: 3
closedIssues: 244
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2023-05-26T13:49:22Z"
lastCommitAt: "2026-12-28T13:52:48Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 83
maintainers: ["k35o", "k8o-bot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/abaabc55c4eedcb91732e6e2e16059bec98efcbd65f305de799ba5a38c122292/k35o/k8o"
---

# k8o

A website that publishes all content created by k8o.

## Quick Start

```bash
pnpm i --frozen-lockfile

# Set environment variables (use https://<name>.k8o.localhost for the URL. No port number is needed)
# main reads from the main profile in the root fnox.toml, so fnox is required
cp apps/api/.env.example apps/api/.env.local

# Register the local HTTPS CA certificate with the system (first time only)
pnpm portless trust

# Set an environment variable so Node trusts portless's self-signed CA
# Needed when Node clients such as `drizzle-kit migrate` access https://*.localhost
# To make it persistent, add it to ~/.zshrc or similar
export NODE_EXTRA_CA_CERTS=$HOME/.portless/ca.pem

# Start the dev server (proxy + main/api + DB. Starts the DB if it is not running, reuses it if it is already running)
pnpm run dev

# Migration (run in a separate terminal while pnpm dev is running. Local DB values are read from the main profile in fnox)
fnox exec -P main -- pnpm run -F @repo/database migrate
```

### Local DB (turso)

The local turso (libSQL) starts automatically when `pnpm dev` runs (`packages/database/scripts/local-db.ts` / native TS execution in Node).
