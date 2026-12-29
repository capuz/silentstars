---
repo: "may-today/screen"
name: "screen"
description: "Mayday teleprompter"
readmeQualityOk: true
url: "https://github.com/may-today/screen"
homepage: "https://screen.mayday.blue"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
stars: 13
forks: 5
openIssues: 0
closedIssues: 4
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2023-06-18T19:58:53Z"
lastCommitAt: "2026-12-29T05:35:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 65
maintainers: ["ddiu8081", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/69ef14f353f1daaf1c7c88ce8ddbbee1954212ebdb30aa976db25b89273670e7/may-today/screen"
---

# MayScreen

Mayday teleprompter.

[screen.mayday.blue](https://screen.mayday.blue)

## Features

- PWA Support
- WebRTC communication based on [PeerJS](https://peerjs.com/)
- Powered by [React Router](https://reactrouter.com/) in SPA mode & [shadcn/ui](https://ui.shadcn.com/) on [UI SDK](https://ui-sdk.dev/)

## Development

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm build      # static files in build/client
```

Keep the dev server on port 3000: the song library only allows cross-origin
requests from `localhost:3000` and the production domain.

UI components in `app/components/ui` come from the shadcn CLI. Add more with
`pnpm dlx shadcn@latest add <component>`.

## Amp Orbs

`.agents/setup` uses the orb's preinstalled Node.js, ensures the pnpm version
specified in `package.json` and installs all dependencies from `pnpm-lock.yaml`. It copies `.env.example` to `.env` only if `.env` is missing;
the default development setup needs no secrets or database.
