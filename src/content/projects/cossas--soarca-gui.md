---
repo: "COSSAS/SOARCA-GUI"
name: "SOARCA-GUI"
description: "A modern GUI for SOARCA https://github.com/COSSAS/SOARCA"
readmeQualityOk: true
url: "https://github.com/COSSAS/SOARCA-GUI"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["cybersecurity", "gui", "orchestration"]
stars: 8
forks: 3
openIssues: 12
closedIssues: 72
watchers: 3
contributors: 6
recentReleases: 2
createdAt: "2024-06-17T14:02:51Z"
lastCommitAt: "2026-12-07T12:29:01Z"
lastReleaseAt: "2026-12-04T08:59:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 80
maintainers: ["Paul2803k", "dying-breed", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a7d1162f046a942a5c4b5202af380d4b214e6a6f54139215b7e6778f4b37039/COSSAS/SOARCA-GUI"
---

# SOARCA-GUI

Modern [React](https://react.dev) + [Vite](https://vitejs.dev) frontend for the [SOARCA](https://github.com/COSSAS/SOARCA) platform, providing a lightweight UI to interact with SOARCA services. The app uses [TypeScript](https://www.typescriptlang.org/), [styled-components](https://styled-components.com/) for theming, [React Router](https://reactrouter.com/) for navigation, and [React Query](https://tanstack.com/query) for data fetching.

> **Warning**
>
> SOARCA-GUI is still in development and features and look may change with time.

## Requirements

- [Node.js](https://nodejs.org/) 20+ (if runned locally)
- [npm](https://www.npmjs.com/) 10+ (if runned locally)
- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) (for building/running from docker image)

The UI targets current desktop browsers with ES2024 support (Chrome/Edge 117+,
Firefox 119+, Safari 17.4+). API queries refetch stale data when the window
regains focus or the connection returns.
