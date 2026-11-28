---
repo: "pkic/pkic.org"
name: "pkic.org"
description: "Source of the pkic.org website"
readmeQualityOk: true
url: "https://github.com/pkic/pkic.org"
homepage: "https://pkic.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["hugo", "website"]
stars: 11
forks: 120
openIssues: 9
closedIssues: 20
watchers: 5
contributors: 70
recentReleases: 0
createdAt: "2021-01-15T11:18:43Z"
lastCommitAt: "2026-11-28T11:40:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "fork_magnet"]
healthScore: 93
undervaluedScore: 80
maintainers: ["vanbroup", "svenska-primekey", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/329891143/6aebdb80-80da-11eb-813a-22f238ef3496"
fundingLinks: ["GITHUB:https://github.com/pkic", "CUSTOM:https://pkic.org/sponsors"]
---

# pkic.org website

## Test the portal locally

One command gives you a complete local copy of the website and portal with synthetic data. You need Git, Node.js 24 or newer, and pnpm (`corepack enable` provides the version this repository pins).

1. Clone the repository and install its dependencies:

   ```sh
   git clone https://github.com/pkic/pkic.org.git
   cd pkic.org
   pnpm install
   ```

2. Start the local test environment:

   ```sh
   pnpm dev:test
   ```

3. When it prints "Local test environment is ready", open the URLs it shows:
   - the portal at `http://localhost:8788/portal/`
   - the captured email inbox at `http://127.0.0.1:8799/`
4. To sign in, request a sign-in link in the portal for `admin@pkic.org`, the seeded administrator, or for any other address to see what a new visitor sees. Open the captured email inbox and follow the link in the newest message.
