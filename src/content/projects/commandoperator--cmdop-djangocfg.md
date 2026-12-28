---
repo: "commandoperator/cmdop-djangocfg"
name: "cmdop-djangocfg"
description: "Launch a SaaS development stack in one command. Django CFG, Next.js and Storybook, with an AI-accessible Docker workspace powered by CMDOP."
readmeQualityOk: true
url: "https://github.com/commandoperator/cmdop-djangocfg"
homepage: "https://djangocfg.cmdop.ai"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [51, 32]
topics: ["admin", "ai", "django", "django-rest-framework", "django-unfold", "llm", "pydantic"]
stars: 23
forks: 1
openIssues: 1
closedIssues: 2
watchers: 3
contributors: 3
recentReleases: 7
createdAt: "2025-09-28T04:44:54Z"
lastCommitAt: "2026-12-28T14:28:04Z"
lastReleaseAt: "2026-11-30T07:29:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 83
undervaluedScore: 67
maintainers: ["markolofsen"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1065615556/7cbc4a42-61d2-4451-9cdf-f60978eb0c74"
discussionCount: 0
---

# Django CFG

**Launch a complete SaaS development stack in one command.**

Django, Next.js, Storybook and a CMDOP workspace, ready to build on.

[Documentation](https://djangocfg.cmdop.ai/) ·
[Installation](https://djangocfg.cmdop.ai/getting-started/installation) ·
[Built-in apps](https://djangocfg.cmdop.ai/features/built-in-apps/overview) ·
[GitHub Issues](https://github.com/commandoperator/cmdop-djangocfg/issues)

---

Django CFG gives you a working starting point for a SaaS product: a Django API,
a Next.js app and account cabinet, Storybook for the shared UI, and the services
that run them. The Docker workspace runs on a Linux development server; your
editor, browser and AI agent can stay on your computer.

## Start here

- **Run the whole workspace.** Clone the
  [public repository](https://github.com/commandoperator/cmdop-djangocfg), check the
  [Docker prerequisites](https://github.com/commandoperator/cmdop-djangocfg/tree/main/docker-cfg#readme),
  then run `make docker-quickstart` from the repository root on your Docker host.
- **Use Django CFG in your own project.** Run `python -m pip install django-cfg`.
  The library works without Docker, the reference app or CMDOP.
