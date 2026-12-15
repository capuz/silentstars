---
repo: "marcomontalbano/tailserve"
name: "tailserve"
description: "Your dev servers, on your tailnet. Check your coding agent's work from anywhere."
readmeQualityOk: true
url: "https://github.com/marcomontalbano/tailserve"
language: "Go"
languages: ["Go"]
languagePcts: [90]
topics: ["cli", "dev-server", "developer-tools", "local-development", "localhost", "remote-development", "tailnet", "tailscale", "tailscale-serve", "agents"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-16T09:00:58Z"
lastCommitAt: "2026-12-15T09:56:53Z"
lastReleaseAt: "2026-12-06T10:05:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["marcomontalbano"]
openGraphImageUrl: "https://opengraph.githubassets.com/744e057793cb7d8a77a8ae8b7678d4b073f49d08b877ac97371e65836763ff9d/marcomontalbano/tailserve"
---

Your dev servers, on your tailnet. Check your coding agent's work from anywhere.

    tailserve watches the development servers running on your machine and makes the ones you allow reachable from every device in your <a href="https://tailscale.com">Tailscale</a> network. Automatically, with a dashboard that links to all of them.

    &nbsp;&nbsp;&nbsp;

## :thinking: Why?

If you use Tailscale, you've probably used [`tailscale serve`](https://tailscale.com/docs/features/tailscale-serve) to access a local dev server from your phone. I did too.

The routine was always the same: `npm run dev`, then `tailscale serve --bg 5173`, then grab my phone. Then I'd start another project on `5174`, maybe a Storybook on `6006`, and repeat the whole thing.

Eventually, I'd stop everything but forget to clean up the Tailscale mappings. The next day, I'd find a bunch of stale entries pointing to ports where nothing was running anymore.
