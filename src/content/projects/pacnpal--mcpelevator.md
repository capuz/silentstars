---
repo: "pacnpal/mcpelevator"
name: "mcpelevator"
description: "Self-hosted control plane for MCP servers. Runs stdio, Docker, remote, OpenAPI and GraphQL servers in one container and serves each as an authenticated Streamable HTTP endpoint, with roles, scoped tokens, encrypted secrets, groups and a built-in control MCP."
readmeQualityOk: true
url: "https://github.com/pacnpal/mcpelevator"
homepage: "https://pacnpal.github.io/mcpelevator/"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["docker", "fastapi", "llm-tools", "mcp", "model-context-protocol", "self-hosted", "sveltekit"]
stars: 7
forks: 1
openIssues: 23
closedIssues: 82
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-26T02:43:30Z"
lastCommitAt: "2026-11-30T19:30:58Z"
lastReleaseAt: "2026-08-09T13:01:32Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 56
maintainers: ["pacnpal", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/33a0b4dcb1c2f4ca637a36bb8e1ef17ae0f7608b1de5b6618a6a819e06293f83/pacnpal/mcpelevator"
---

# mcpelevator

**Elevate MCP servers into authenticated HTTP endpoints. Self-hosted, in one container.**

Most [MCP](https://modelcontextprotocol.io) servers ship as **stdio** programs (`npx -y …`, `uvx …`, a command, a docker image). Stdio only works when the client can spawn the process locally, which **phones and most "any device" setups can't do**. mcpelevator runs those servers for you and exposes each one as a remote **Streamable HTTP** endpoint (the transport Claude mobile, Flutter clients, etc. connect to). Add a server, press start, copy the URL into your client. Each server can also opt into a plain **REST/OpenAPI** surface (`/s/<slug>/rest/<tool>`), so curl, automation, and GPT Actions can call its tools without speaking MCP.

Already-remote servers work too: point mcpelevator at an existing Streamable-HTTP/SSE MCP URL (the `remote` runner) and it proxies that upstream behind the same auth, supervision, and per-client copy menu as a local one — handy for putting bearer auth in front of a remote server, or giving every client one consistent endpoint.
