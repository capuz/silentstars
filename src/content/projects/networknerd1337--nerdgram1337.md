---
repo: "NetworkNerd1337/nerdgram1337"
name: "nerdgram1337"
description: "Local-first Mermaid diagram editor with live preview, linting, linked diagrams, and diagrams generated from CSV, JSON, CDP, and LLDP data. Your files stay plain .mmd on disk, with history, templates, a REST API, an npm CLI, optional private GitHub sync, and Docker. Free, open source, no account."
readmeQualityOk: true
url: "https://github.com/NetworkNerd1337/nerdgram1337"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["cdp", "cli", "diagram-editor", "diagrams", "docker", "lldp", "markdown", "mermaid", "network-diagrams", "react"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 497
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-12T01:33:29Z"
lastCommitAt: "2026-12-27T15:40:21Z"
lastReleaseAt: "2026-11-28T18:59:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 55
maintainers: ["NetworkNerd1337", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1454696332/bcd68e58-4bca-4149-8c3c-bbde6f050192"
fundingLinks: ["KO_FI:https://ko-fi.com/networknerd1337"]
discussionCount: 1
---

# NerdGram1337

NerdGram1337 is a local, code-first app for network diagrams in [Mermaid](https://mermaid.js.org/). It is [MIT](https://github.com/NetworkNerd1337/nerdgram1337/blob/HEAD/LICENSE) licensed, © Ryan Thomas Huff.

You edit a diagram, preview it live, and keep it as a real `.mmd` file on disk. Generate a diagram from CSV, JSON, network JSON, CDP and LLDP, a routing table, or ARP and MAC tables you already have, and keep hand edits outside the generated block. Exports use the diagram theme and background. Export **SVG**, **PNG**, **JPG**, or **PDF**. JPG and PDF are exports from the browser. The API and the CLI render SVG or PNG. Optional Git sync can copy those diagrams to a private repository you own.

There is no account, no hosted service, no AI generation, and no paywall.

The **client** is a React app: the dashboard, the paste page, and the split editor. The **server** is an Express API that reads and writes the files. In development they run side by side. A production build, including the Docker image, serves the built client and the API from one process.
