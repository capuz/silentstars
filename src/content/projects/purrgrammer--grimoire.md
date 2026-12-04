---
repo: "purrgrammer/grimoire"
name: "grimoire"
description: "a nostr client for magicians"
readmeQualityOk: true
url: "https://github.com/purrgrammer/grimoire"
homepage: "https://grimoire.rocks"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["nostr"]
stars: 42
forks: 15
openIssues: 3
closedIssues: 57
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2025-12-10T16:27:54Z"
lastCommitAt: "2026-12-04T19:54:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 59
maintainers: ["purrgrammer", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a6250f0e1c8b6ca175716def36c5d83f260afad6c09fbb6c1df5edb65ac7b509/purrgrammer/grimoire"
---

# Grimoire

A Nostr protocol explorer and developer tool with a tiling window manager interface.

## Features

- **Tiling Windows** - Each window is a Nostr "app" (profile viewer, event feed, NIP docs, etc.)
- **Command Palette** - Unix-style commands via `Cmd+K` to open apps and navigate
- **Multi-workspace** - Virtual desktops with independent layouts
- **Real-time** - Reactive event subscriptions with automatic updates

## Stack

React 19, TypeScript, Vite, TailwindCSS, Jotai, Dexie, Applesauce

## Getting Started

Requires Node 24 or newer (`.nvmrc` pins 26).

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run typecheck` | Typecheck without emitting |
| `npm run lint` | Lint code |
| `npm run format` | Format code |

## License

MIT
