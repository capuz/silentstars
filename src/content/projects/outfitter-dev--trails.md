---
repo: "outfitter-dev/trails"
name: "trails"
description: "Agent-native, contract-first TypeScript framework. Define once. Surface everywhere."
readmeQualityOk: true
url: "https://github.com/outfitter-dev/trails"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-28T11:23:32Z"
lastCommitAt: "2026-12-26T23:37:38Z"
lastReleaseAt: "2026-09-12T00:19:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 59
maintainers: ["galligan", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8416d6b0c0b7685daa17a2925c9c6ef309ad9678947585edf730421264bd4e54/outfitter-dev/trails"
---

# Trails

Trails is a contract-first TypeScript framework for [Bun](https://bun.sh). You define a capability once as a [trail](https://github.com/outfitter-dev/trails/blob/HEAD/docs/lexicon.md#trail): typed input, typed output, examples, and the code that does the work. Trails derives the CLI command, the MCP tool, the HTTP route and the JSON-RPC method from that one definition.

Every [surface](https://github.com/outfitter-dev/trails/blob/HEAD/docs/lexicon.md#surface) reads the same contract, so there is no second copy of a parameter name, a validation rule or an error for one of them to get wrong. Making the surfaces drift apart takes more work than keeping them aligned.

## Try it

You need Bun. The commands below create an app from the published `0.9.0` packages and run its first trail.

```bash
bunx @ontrails/trails@0.9.0 create my-app --permit '{"actors":[],"id":"local-dev","scopes":["project:write"]}'
cd my-app
bun install
bun bin/cli.ts hello --name Ada
```

`create` lists the files it wrote, and `bun install` reports what it installed. The last command prints:

```json
{
  "message": "Hello, Ada!"
}
```
