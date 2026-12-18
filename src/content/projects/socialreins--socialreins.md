---
repo: "socialreins/socialreins"
name: "socialreins"
description: "Open-source social media manager for teams. Schedule one post to 11 networks, hold approvals, and answer comments and DMs in one inbox. Self-host with Docker for free or deploy on Railway."
readmeQualityOk: true
url: "https://github.com/socialreins/socialreins"
homepage: "https://socialreins.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["bluesky", "instagram", "mcp", "open-source", "scheduler", "self-hosted", "social-media", "social-media-management", "threads", "nextjs"]
stars: 50
forks: 18
openIssues: 0
closedIssues: 11
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-10-26T14:54:22Z"
lastCommitAt: "2026-12-18T14:52:18Z"
lastReleaseAt: "2026-12-15T15:36:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 49
maintainers: ["HarunRRayhan", "dependabot[bot]", "madireis"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434529182/854e6cff-3685-4ef5-8b47-4a0248c80164"
fundingLinks: ["GITHUB:https://github.com/HarunRRayhan"]
---

Schedule one post to 11 networks, hold approvals, and answer comments and direct messages from one inbox.</p>

## Run it in 5 minutes

You need Docker with Compose. Nothing else is installed on your machine. On Windows, run these commands inside WSL 2 (Ubuntu) with Docker Desktop's WSL integration switched on, in a clone made there: see [On Windows](https://github.com/socialreins/socialreins/blob/HEAD/CONTRIBUTING.md#on-windows).

```sh
git clone --recurse-submodules https://github.com/socialreins/socialreins && cd socialreins
sh scripts/init.sh        # writes .env with generated secrets; asks for your email, the server's admin
docker compose up -d      # Postgres, brain (the API) and web
```

Open http://localhost:3000, choose **Sign up** and use the email you gave `init.sh`. A new install sends no mail: **the sign-in link is in brain's log**, not in your inbox. Print it, open it and press the sign-in button:

```sh
docker compose logs brain | grep -o 'http[^ "\\]*auth/magic/[A-Za-z0-9_-]*' | tail -n 1
```

You are in, as admin of your own server. Two things are left before it is useful:
