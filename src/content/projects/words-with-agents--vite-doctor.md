---
repo: "words-with-agents/vite-doctor"
name: "vite-doctor"
description: "Catch the AI slop your agents ship."
readmeQualityOk: true
url: "https://github.com/words-with-agents/vite-doctor"
homepage: "https://vite-doctor.onmax.me"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai", "nitro", "nuxt", "vite", "vue", "vuejs"]
stars: 37
forks: 0
openIssues: 2
closedIssues: 65
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-10T16:15:25Z"
lastCommitAt: "2026-12-04T20:16:22Z"
lastReleaseAt: "2026-09-05T06:53:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 44
maintainers: ["onmax", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/6148e7f7a3d978141a64047a0f62c9f80ccbd3e222ab72df38f8f0204d2a2fa7/words-with-agents/vite-doctor"
---

Vite Doctor catches the framework bugs a generic linter and an AI agent miss in Nuxt, Vue, Vite, Nitro, and H3 projects. It reads app code, config, installed packages, and server handlers, follows the runtime versions the framework actually loads, and prints a report an agent can act on: a Diagnostic Code, the file and range, why it matters, and the fix.

[Docs](https://vite-doctor.onmax.me) · [CLI](https://vite-doctor.onmax.me/cli) · [Configuration](https://vite-doctor.onmax.me/cli/configuration) · [CI](https://vite-doctor.onmax.me/cli/ci) · [Nuxt](https://vite-doctor.onmax.me/nuxt) · [Vite](https://vite-doctor.onmax.me/vite) · [Extending Doctor](https://vite-doctor.onmax.me/extending) · [npm](https://www.npmjs.com/package/vite-doctor)

## Run it

From the project root, with dependencies installed:

```bash
pnpm dlx vite-doctor .
```

Doctor needs no config file. It activates Rule Packs from the project's dependencies. Narrow a run to changed lines, one Rule, or stricter presets:

```bash
pnpm dlx vite-doctor . --changed
pnpm dlx vite-doctor . --rules nuxt/fetch/no-raw-fetch-in-setup
pnpm dlx vite-doctor . --strict
pnpm dlx vite-doctor . --fix
```
