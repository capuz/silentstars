---
repo: "spicets/spice-ts"
name: "spice-ts"
description: "TypeScript-native SPICE circuit simulator"
readmeQualityOk: true
url: "https://github.com/spicets/spice-ts"
homepage: "https://spicets.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 32
forks: 4
openIssues: 140
closedIssues: 1530
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-04-08T19:53:19Z"
lastCommitAt: "2027-01-01T11:33:22Z"
lastReleaseAt: "2026-12-17T21:26:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 57
maintainers: ["mfiumara"]
openGraphImageUrl: "https://opengraph.githubassets.com/42025e2c77c51312a8e5b7d0a0f01c729ec1c24ea2c6297471b2af6e9ab9ff56/spicets/spice-ts"
---

# spice-ts

**The SPICE simulator built for agents.**

TypeScript-native circuit simulation with an MCP server, JSON in and out, and structured errors a model can act on.
It runs in Node, in the browser or inside an agent sandbox, with no ngspice binary to ship.
Accuracy is checked against ngspice on a public, reproducible benchmark, and every outcome is published, failures included.

**[Live showcase](https://spicets.github.io/spice-ts/)** · **[Parity report](https://github.com/spicets/spice-ts/blob/HEAD/benchmarks/AGGREGATE_PARITY.md)** · **[MCP server](https://github.com/spicets/spice-ts/blob/HEAD/packages/mcp/README.md)**

---

### Give your agent a simulator

`@spice-ts/mcp` is not published to npm yet; run it from a clone of this repo.

```sh
pnpm install && pnpm --filter @spice-ts/mcp... build
```

```jsonc
{
  "mcpServers": {
    "spice": {
      "command": "node",
      "args": ["/absolute/path/to/spice-ts/packages/mcp/dist/stdio.js"]
    }
  }
}
```
