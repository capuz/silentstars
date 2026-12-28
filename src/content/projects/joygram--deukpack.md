---
repo: "joygram/DeukPack"
name: "DeukPack"
description: "The data contract AI coding needs: agents write logic against generated types, not guesses. Very fast, everywhere: one schema, the same bytes in TypeScript, JavaScript, Python, C#, C++ and Rust."
readmeQualityOk: true
url: "https://github.com/joygram/DeukPack"
homepage: "https://deuklab.com/deukpack"
language: "TypeScript"
languages: ["TypeScript", "Handlebars"]
languagePcts: [46, 44]
topics: ["binary-format", "code-generator", "codegen", "cpp", "csharp", "idl", "javascript", "protobuf", "pydantic", "python"]
stars: 20
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-03-18T22:53:30Z"
lastCommitAt: "2026-12-28T12:16:20Z"
lastReleaseAt: "2026-11-30T02:05:53Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["joygram"]
openGraphImageUrl: "https://opengraph.githubassets.com/a51cbb137de2b0b3210d06e90ec2b1742f420e758e3207559967f27a31051a39/joygram/DeukPack"
---

Skills for Codex, Claude Code and Gemini CLI — <a href="skills/deukpack/SKILL.md">deukpack</a>, <a href="skills/dptable/SKILL.md">dptable</a>, <a href="skills/dpsql/SKILL.md">dpsql</a></p>

## Load items for 100 offers in one query

Suppose 100 offers reference 12 items. Mark `ShopRow.item` with `[fk:item.cid]` and DpTable generates this C# lookup.

```csharp
var items = ItemRowReader.ForShopRowItem(source, offers);
```

- **One query.** The 12 distinct keys fit in the default page of 500. You get 100 positions in offer order, with `null` for missing items.
- **Zero queries with a populated dictionary.** Pass it in place of `source`. Skip the hand-written deduplication and reorder loop.
- **Typed sales totals.** DpSql generates the result type and mapper for a query with `SUM(quantity) AS total`. Rename the alias and regenerate to let the C# compiler flag callers still using the old property.
