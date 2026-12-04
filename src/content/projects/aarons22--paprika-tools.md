---
repo: "aarons22/paprika-tools"
name: "paprika-tools"
description: "MCP server for Paprika Recipe Manager"
readmeQualityOk: true
url: "https://github.com/aarons22/paprika-tools"
language: "Python"
languages: ["Python", "Go"]
languagePcts: [71, 28]
stars: 12
forks: 9
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-03-18T00:03:34Z"
lastCommitAt: "2026-12-04T19:59:07Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 78
undervaluedScore: 51
maintainers: ["aarons22"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a51108a7084240947d4baef7d3a325cfd0029a1f73b7ea9f62d2cf438fc37b7/aarons22/paprika-tools"
---

# Paprika

Tools for interacting with the [Paprika Recipe Manager](https://www.paprikaapp.com).

| | What it is |
|---|---|
| [`openapi.yaml`](https://github.com/aarons22/paprika-tools/blob/HEAD/openapi.yaml) | OpenAPI 3.0.3 spec — machine-readable definition of the unofficial Paprika API |
| [`paprika/`](https://github.com/aarons22/paprika-tools/blob/HEAD/paprika/) | Go CLI — resource-grouped commands with table + JSON output and shell completions |
| [`paprika_mcp/`](https://github.com/aarons22/paprika-tools/blob/HEAD/paprika_mcp/) | Python FastMCP server — exposes Paprika data as MCP tools for AI agents |

---

## CLI

### Install

**Build from source** (requires Go 1.21+):

```bash
git clone https://github.com/aarons22/paprika-tools
cd paprika-tools/paprika
go build -o paprika .
mv paprika /usr/local/bin/
```

**go install** (once the repo is tagged):

```bash
go install github.com/aarons22/paprika-tools/paprika@latest
```

### Authenticate

```bash
paprika account login --email you@example.com --password yourpassword
```
