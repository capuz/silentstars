---
repo: "getployz/ployz"
name: "ployz"
description: "The agent-first platform for your own servers. Deploy apps, databases and preview environments to Linux servers you rent, from Claude Code, Codex or your terminal."
readmeQualityOk: true
url: "https://github.com/getployz/ployz"
homepage: "https://ployz.dev"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [70, 27]
topics: ["coding-agents", "deployment", "devops", "docker", "heroku-alternative", "mcp", "paas", "preview-environments", "self-hosted", "wireguard"]
stars: 12
forks: 2
openIssues: 6
closedIssues: 1858
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-12T15:23:15Z"
lastCommitAt: "2026-12-06T12:07:22Z"
lastReleaseAt: "2026-08-19T13:14:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 55
maintainers: ["nick-potts"]
openGraphImageUrl: "https://opengraph.githubassets.com/989c9a33e910ee4a050c34df12c40cc7d94cd16736899ce4862acc119598e36d/getployz/ployz"
---

Preview environments on servers you own. One command from a fresh server to https.

Ployz turns Linux servers you rent into a platform your coding agent can run. It builds your app,
gives it an https address and runs its databases and workers next to it. Any pull request can get
its own preview environment. Start with one server and add more when you need them.

  The workflow of the hosted platforms you like, on servers you rent.

## Use it with your agent

Paste this into your coding agent.

```text
Set me up for Ployz: https://ployz.dev/agents.md
```

It installs the CLI, signs you in and registers the Ployz MCP tools. From
then on it runs the same commands you would: it deploys, adds databases, reads logs and metrics,
scales services and rolls back.

An agent app with no terminal can add `https://ployz.dev/mcp` as a remote MCP server instead
([how](https://github.com/getployz/ployz/blob/HEAD/docs/user/account/connect-an-agent.md)). The server is `dev.ployz/ployz` in the
[MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=dev.ployz/ployz) and on
[Glama](https://glama.ai/mcp/connectors/dev.ployz/ployz).
