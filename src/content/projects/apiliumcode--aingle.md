---
repo: "ApiliumCode/aingle"
name: "aingle"
description: "The verifiable memory cortex for AI agents: a semantic graph and vector search with zero-knowledge provenance."
readmeQualityOk: true
url: "https://github.com/ApiliumCode/aingle"
homepage: "https://apilium.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["agent-memory", "cortex", "embeddings", "graph-database", "hnsw", "knowledge-graph", "neural-memory", "p2p", "rust", "semantic-memory"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-22T08:43:25Z"
lastCommitAt: "2026-12-29T16:07:58Z"
lastReleaseAt: "2026-03-09T12:01:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 80
maintainers: ["ApiliumDevTeam"]
openGraphImageUrl: "https://opengraph.githubassets.com/e9ea6b7bc19e4b1df672a747ff91365ce54b07302218ca0e780c0903ef01a789/ApiliumCode/aingle"
discussionCount: 0
---

---

## Try your first graph

**What does Station 1 measure?** Open the seven-statement sample bundled with
AIngle Studio and Córtex. All you need is Docker with Linux containers.

```sh
docker run -d --name aingle-studio --init --read-only --cap-drop ALL --security-opt no-new-privileges --tmpfs /tmp:mode=1777,size=64m -p 127.0.0.1:48188:48188 -v aingle-studio-data:/data apilium/aingle-studio:0.15.0
```

Open [Studio on this computer](http://127.0.0.1:48188/) when the container is
healthy. Select **Station 1** under **AIngle Lab**, then **Center and explore**.
Follow `reads` to **Temperature**. Reload and try **Station 2** for **Pressure**.

[Walkthrough and troubleshooting](https://github.com/ApiliumCode/aingle/blob/HEAD/docs/tutorials/getting-started.md) ·
[Primera prueba en español](https://github.com/ApiliumCode/aingle/blob/HEAD/docs/tutorials/es/getting-started.md) ·
[Docker Hub](https://hub.docker.com/r/apilium/aingle-studio)
