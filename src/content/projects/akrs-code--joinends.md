---
repo: "akrs-code/joinends"
name: "joinends"
description: "Set up a project with any frontend and any backend, in one command."
readmeQualityOk: true
url: "https://github.com/akrs-code/joinends"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [86]
topics: ["cli", "django", "express", "fastapi", "generator", "go", "laravel", "nestjs", "nextjs", "project-setup"]
stars: 7
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 3
createdAt: "2026-12-26T07:37:30Z"
lastCommitAt: "2026-12-29T05:36:12Z"
lastReleaseAt: "2026-12-27T06:22:13Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["akrs-code"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ea65088c4942615bcf0430b1598df06e797f3444d2498faacfb711c712a7e62/akrs-code/joinends"
discussionCount: 1
---

# joinends

Set up a project with any frontend and any backend, in one command.

```sh
npx joinends init shop --frontend nextjs --backend laravel --db postgres
```

You pick the two sides separately, from 7 frontends and 8 backends. joinends then:

- runs each framework's own official setup tool, so you get the standard project
- installs the database library and writes its settings
- lets the frontend call the backend
- generates resources, with their fields, validation and tests
- adds services such as Stripe, S3 storage, email and Sentry
- shows every change first with `--dry-run`, and undoes the last command with `rollback`

It is not an AI app builder. It does the setup, and you write the app.

| Frontend | Backend | Database |
| --- | --- | --- |
| Next.js, React, Vue, Nuxt, SvelteKit, Angular, Expo | NestJS, Express, Laravel, Rails, Django, FastAPI, Go, Spring Boot | PostgreSQL, MySQL, SQLite, MongoDB |

**Status:** early. Commands and files may still change before 1.0. It is tested most on Linux. If something fails on Windows or macOS, please [report it](https://github.com/akrs-code/joinends/issues).
