---
repo: "huang-sh/PiX"
name: "PiX"
description: "A non-linear AI agent workbench — session is a tree: branch anytime, and context follows the branch"
readmeQualityOk: true
url: "https://github.com/huang-sh/PiX"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [70]
topics: ["ai-agent", "pi-agent", "pi-coding-agnet"]
stars: 248
forks: 23
openIssues: 8
closedIssues: 4
watchers: 1
contributors: 7
recentReleases: 6
createdAt: "2026-09-04T08:20:23Z"
lastCommitAt: "2026-12-04T04:38:50Z"
lastReleaseAt: "2026-09-08T15:40:09Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 86
undervaluedScore: 26
maintainers: ["huang-sh", "kennyLeeCrunchy", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e389852fc7b9f03040e6ecdaf62c0719bc3692b5fb4a50432dd3f9720dcebe2a/huang-sh/PiX"
---

---

A PiX session is not a line — it is a graph that keeps growing: every conversation turn is a node, and any node can sprout a new branch at any time.

## Non-linear sessions

A traditional AI chat is a single timeline: to change direction you either start over or keep piling questions onto the same thread until the context becomes a mess.

PiX organizes a session as a graph that grows left to right:

- Every turn (your prompt plus the assistant's reply and tool calls) is a node on the graph.
- Several directions can live on the same graph — switch to another branch at any time and keep going, without interference.
- When a path works out, keep going deeper; dead ends stay on the graph, and you can always come back and try another route.
- Sessions are real Pi sessions — no new format — so they remain usable outside PiX.
- Session files default to `~/.pix/agent/sessions/<encoded-project-path>/`, using Pi's project directory naming. Settings → Sessions → Session directory can override this location; leave it empty to use the default. `PIX_HOME` relocates the PiX profile.
