---
repo: "MohammadElsayedFahmy/ApplyCrew"
name: "ApplyCrew"
description: "Job-search crew: AI agents apply for you from their own browser, read the replies and keep a dashboard. Self-hosted in Docker."
readmeQualityOk: true
url: "https://github.com/MohammadElsayedFahmy/ApplyCrew"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [53, 40]
topics: ["ai-agents", "automation", "docker", "python", "self-hosted"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-12-05T12:47:37Z"
lastCommitAt: "2026-12-08T13:44:51Z"
lastReleaseAt: "2026-12-08T13:46:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 31
maintainers: ["MohammadElsayedFahmy"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cd534122c50c2666f13073876ee4c50f1ebec5f72f60829bbacd461641cbeee/MohammadElsayedFahmy/ApplyCrew"
---

# ApplyCrew

A crew of AI agents that does the repetitive part of a job search. It finds new jobs, fills in applications with your real CV, reads employer replies and tells you when someone wants to talk. It runs on your own computer in Docker, and you use it in your web browser.

## Start it

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/), Git, and a paid plan for an AI agent. Claude Code (Claude Pro or Max) is recommended; OpenAI Codex and Gemini CLI also work but are experimental.

```bash
git clone https://github.com/MohammadElsayedFahmy/ApplyCrew.git applycrew
cd applycrew
docker compose up -d --build
```

The first build takes several minutes. Then open **http://localhost:8080** and follow the four steps on the Home page:

1. Sign in to your AI agent.
2. Upload your CV as a PDF.
3. Open **Setup** and answer the questions, one at a time (about 30 minutes).
4. Sign in to Gmail, LinkedIn and your job boards.
