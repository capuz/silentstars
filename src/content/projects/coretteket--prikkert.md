---
repo: "Coretteket/prikkert"
name: "prikkert"
description: "Mirror from Codeberg."
readmeQualityOk: true
url: "https://github.com/Coretteket/prikkert"
homepage: "https://codeberg.org/qcoret/prikkert"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [53, 45]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2024-12-29T21:03:17Z"
lastCommitAt: "2026-12-27T17:17:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 56
maintainers: ["Coretteket", "jvnknvlgl"]
openGraphImageUrl: "https://opengraph.githubassets.com/b83a4acd1e0601285c4c654b6534d2fdae50d36545281700d0b81e895f4a23a3/Coretteket/prikkert"
---

# Prikkert

Prikkert is the open-source app for scheduling group events. It makes four core promises:

- **Always free**: no paid features or hidden costs
- **No ads**: no sponsored content or pop-ups
- **No tracking**: no analytics, no data selling, no accounts
- **Open source**: anyone can read, modify, and self-host the code

Built with [SvelteKit](https://svelte.dev) (frontend framework), [Tailwind CSS](https://tailwindcss.com) (styling), [Drizzle ORM](https://orm.drizzle.team) (ORM), and [Wuchale](https://wuchale.dev) (i18n).

## Contributing

Contributions are very welcome! Check the [issue tracker](https://codeberg.org/qcoret/prikkert/issues) for open tasks or open a new issue to discuss your idea.

## Development

You'll need Node 24+, pnpm 12+, and Docker.

```bash
cp .env.example .env
# set values in .env
pnpm install
docker compose -f compose.yml up -d
pnpm drizzle-kit push
pnpm dev
```

The SvelteKit development server runs on `localhost:5173` by default. It also runs the Wuchale watcher, which automatically extracts translation strings from the code. Please update translations in `src/locales` and run `pnpm wuchale --clean` before committing.
