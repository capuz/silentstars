---
repo: "kubed-io/mcp-kb"
name: "mcp-kb"
description: "Serve Agent Skills and prompts from git, WebDAV and plugin marketplaces over MCP, scoped per agent."
readmeQualityOk: true
url: "https://github.com/kubed-io/mcp-kb"
homepage: "https://github.com/kubed-io/mcp-kb/wiki"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent-skills", "claude-code", "claude-skills", "fastmcp", "knowledge-base", "mcp", "mcp-server", "nextcloud", "plugin-marketplace", "prompts"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 81
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-04T21:02:45Z"
lastCommitAt: "2026-12-27T18:23:13Z"
lastReleaseAt: "2026-12-26T23:31:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 67
maintainers: ["kubed-io[bot]", "kferrone"]
openGraphImageUrl: "https://opengraph.githubassets.com/32b14dfad995a08554578d5e9db8f73aa53f483eeb257349ac3745e34906956b/kubed-io/mcp-kb"
---

# 📚 mcp-kb

**Every skill, one address.** mcp-kb is a self-hosted [MCP][] server for [Agent Skills][] and
prompts. Name your git repositories, [Nextcloud][] folders and plugin marketplaces once, and every
agent you run reads from them, each one limited to the shelf you give it. 🗂️

---

## 🗂️ Skills from where they already live

Your skills don't have to move. mcp-kb reads them from git, from a [WebDAV][] server such as
[Nextcloud][], and from local folders, [Kubernetes][] ConfigMap mounts included. The image bakes
nothing in: the server fetches what your config names when it starts.

Pin a git library to a commit and it serves the same bytes a year from now. Put `cache: live` on a
Nextcloud source and a file you save there reaches your agents on their next reads, with no restart
and no rebuild. To try this config, replace `cloud.example.com/remote.php/dav/files/kb` with your
Nextcloud's files address, keep your skills in a `runbooks/skills/` folder there, and set
`NEXTCLOUD_USER` and `NEXTCLOUD_PASSWORD` (an app password):
