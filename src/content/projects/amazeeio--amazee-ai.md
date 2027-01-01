---
repo: "amazeeio/amazee.ai"
name: "amazee.ai"
description: "amazee.ai backend"
readmeQualityOk: true
url: "https://github.com/amazeeio/amazee.ai"
homepage: "https://api.amazee.ai"
language: "Python"
languages: ["Python"]
languagePcts: [86]
stars: 54
forks: 1
openIssues: 2
closedIssues: 22
watchers: 2
contributors: 17
recentReleases: 10
createdAt: "2025-02-17T14:20:03Z"
lastCommitAt: "2026-11-24T11:56:01Z"
lastReleaseAt: "2026-11-21T14:56:37Z"
status: "archived"
tags: ["hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 60
maintainers: ["dspachos", "dan2k3k4", "amazee-ai-automation[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/44b71fcbf150f3aabc9d9cd0eaf20e8e70af5e166bb3044085d0cc50a8235f3f/amazeeio/amazee.ai"
postedAt: "2026-09-22T08:53:36.022Z"
---

# amazee.ai

This repository contains the backend and frontend services for the amazee.ai application. The project is built using a modern tech stack including Python FastAPI for the backend, Next.js with TypeScript for the frontend, and PostgreSQL for the database.

## 🚀 Tech Stack

- **Backend**: Python FastAPI
- **Frontend**: Next.js + TypeScript
- **Database**: PostgreSQL
- **Testing**: Pytest (backend), Jest (frontend)
- **Containerization**: Docker & Docker Compose
- **Orchestration**: Kubernetes with Helm

## 📦 Releasing and deploying

Three steps, all of them yours to start.

1. **Run the `Release` workflow** from the Actions tab. Pick `patch`, `minor` or
   `major`; optionally give a commit on `dev` to release instead of its tip.
2. **Review and merge the `Deploy vX.Y.Z to production` pull request** it opens.
3. **Promote `main` to prod in Lagoon**, by hand. Nothing before this touches
   production.
