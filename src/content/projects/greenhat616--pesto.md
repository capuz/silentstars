---
repo: "greenhat616/pesto"
name: "pesto"
description: "A lightweight and modern paste bin and url shortener."
readmeQualityOk: true
url: "https://github.com/greenhat616/pesto"
homepage: "https://next.paste.a632079.me"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
stars: 11
forks: 0
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2021-10-10T08:43:55Z"
lastCommitAt: "2026-12-29T14:34:08Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 72
undervaluedScore: 60
maintainers: ["greenhat616", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1692dfeb5a16cb98e018b9c0490558103ec214912daabb47b98a539683622156/greenhat616/pesto"
---

# Pesto

A lightweight and modern paste bin.

## Features

:yum: Next.js 16 (`App Router` + `Turbopack`) and React 19 with `React Compiler`

- `RSC` (React Server Components) with a `React.cache()` data access layer for deduplicated server-side fetching
- `Cache Components` (`'use cache'` & `cacheTag`) for immutable paste rendering
- `proxy.ts` combines first-run routing, locale negotiation and optimistic session checks

:globe_with_meridians: I18n with `next-intl` 4 (`en` & `zh-CN`)

:closed_lock_with_key: Auth & Passkeys with `better-auth` and `@better-auth/passkey`

- Email/password credentials hashed with Argon2id (`@node-rs/argon2`), `GitHub` & `Google` OAuth, and email password reset
- Passkey `Conditional UI` (`autoFill`), sessionless Passkey sign-up, and RSC Passkey management

:shield: Typed Server Actions and validation with `next-safe-action` and `zod` v4

- Three-tier action pipeline (`publicActionClient` -> `authActionClient` -> `stepUpActionClient`)
- Client forms powered by `@tanstack/react-form` with Zod validation

:gem: Database ORM with `prisma` 7 and `@prisma/adapter-pg`
