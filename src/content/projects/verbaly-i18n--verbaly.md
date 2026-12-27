---
repo: "verbaly-i18n/verbaly"
name: "verbaly"
description: "Write your text in the code, ship it in every language: an i18n compiler and a ~3 KB runtime for React, Vue, Svelte, Next.js, Nuxt, SvelteKit, Astro and plain HTML. Typed params, no key files, and a CI gate for broken translations."
readmeQualityOk: true
url: "https://github.com/verbaly-i18n/verbaly"
homepage: "https://verbaly.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["i18n", "internationalization", "l10n", "translation", "type-safe", "astro", "compiler", "intl", "localization", "mcp-server"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-03T00:27:54Z"
lastCommitAt: "2026-12-27T18:23:09Z"
lastReleaseAt: "2026-07-07T20:13:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 51
maintainers: ["AronSoto", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1287719700/e59aa920-44f5-4492-8fd0-7e4f5361f866"
fundingLinks: ["GITHUB:https://github.com/AronSoto"]
---

An i18n compiler and a tiny runtime for React, Vue, Svelte, Next.js, Nuxt, SvelteKit, Astro and plain HTML.<br />
  No key files to keep in sync, params typed from the text, and a CI gate that stops broken translations.

## The idea

Most i18n tools ask you to invent a key for every sentence, write it in a file per language and keep the files in step with the code by hand. Verbaly turns that around:

```tsx
// with key files: name it, write it in en.json, es.json, pt.json, keep them in sync
t('dashboard.welcome_back', { name });

// with Verbaly: write the sentence where it is used
t`Welcome back, ${name}`;

// and the compiler writes a stable key and a typed call for you
t('ESsQIvlA', { name });
```

The runtime that ships is **3.92 KB gzip** with zero dependencies, measured on every release by a gate in this repo (`pnpm --filter verbaly size`).

## Quick start

```bash
npx @verbaly/compiler init --locales es   # the languages you translate to
```
