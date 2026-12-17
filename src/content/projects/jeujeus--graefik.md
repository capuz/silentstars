---
repo: "JeuJeus/graefik"
name: "graefik"
description: "Visualize your Traefik v3 routing live: entrypoints → routers → middlewares → services. See which hosts are exposed and how they're protected, which router wins and in what order, and trace where a URL would go. Read-only via the Traefik API."
readmeQualityOk: true
url: "https://github.com/JeuJeus/graefik"
homepage: "https://graefik.de/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [47, 43]
topics: ["traefik-docker", "traefik-routing", "dashboard", "debugging-tool", "devops", "docker", "go", "golang", "graph", "homelab"]
stars: 8
forks: 0
openIssues: 38
closedIssues: 35
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-12-07T16:20:21Z"
lastCommitAt: "2026-12-17T11:28:44Z"
lastReleaseAt: "2026-12-16T19:47:05Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "under_pressure"]
healthScore: 90
undervaluedScore: 55
maintainers: ["JeuJeus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1487301247/79b6ec82-de09-4180-ad75-288abf638227"
---

# <img src="https://raw.githubusercontent.com/JeuJeus/graefik/HEAD/internal/web/ui/favicon.svg" width="40" height="40" alt=""> Graefik

Graefik draws your Traefik v3 routing as a live graph (entrypoint → router →
middlewares → service), read-only from the Traefik API.

Routing spread across labels and files is hard to follow. Traefik's dashboard
shows each router on its own; Graefik shows them together, what is exposed, and
where a request goes.

Try it without Traefik: the [live demo](https://graefik.de/demo.html) runs in your browser on sample data or a snapshot you load ([how it works](https://github.com/JeuJeus/graefik/blob/HEAD/docs/wasm-demo.md)). The [website](https://graefik.de/) gives the overview; this
README is the source of truth for the details.

Beside the graph, three tabs answer the questions you'd otherwise dig through
labels for:
