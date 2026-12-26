---
repo: "JeuJeus/graefik"
name: "graefik"
description: "Make sure every Traefik service is exposed as intended, none by accident: see each host's ways in, its guards and which have no login. One live, read-only graph of entrypoints → routers → middlewares → services, plus which router wins and where a URL goes."
readmeQualityOk: true
url: "https://github.com/JeuJeus/graefik"
homepage: "https://graefik.de/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [46, 43]
topics: ["traefik-docker", "traefik-routing", "dashboard", "debugging-tool", "devops", "docker", "go", "golang", "graph", "homelab"]
stars: 9
forks: 0
openIssues: 17
closedIssues: 83
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-12-07T16:20:21Z"
lastCommitAt: "2026-12-26T10:27:54Z"
lastReleaseAt: "2026-12-23T11:35:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 96
undervaluedScore: 60
maintainers: ["JeuJeus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1487301247/cf064640-8b6c-4d0b-ac3e-b05627f86558"
---

# <img src="https://raw.githubusercontent.com/JeuJeus/graefik/HEAD/internal/web/ui/favicon.svg" width="40" height="40" alt=""> Graefik

Graefik draws your Traefik v3 routing as a live graph (entrypoint → router →
middlewares → service), read-only from the Traefik API.

**Make sure every service is exposed the way you intend, and none by accident.**
Graefik shows how each host can be reached, which middlewares guard it, and
which hosts have no login.

Routing spread across labels and files is hard to follow, and one forgotten
middleware can leave a service open. Traefik's dashboard shows each router on
its own; Graefik shows them together, and where a request goes.

Try it without Traefik: the [live demo](https://graefik.de/demo.html) runs in
your browser, on sample data or a snapshot you load
([how it works](https://github.com/JeuJeus/graefik/blob/HEAD/docs/wasm-demo.md)).

Beside the graph, three tabs answer the questions you'd otherwise dig through
labels for:
