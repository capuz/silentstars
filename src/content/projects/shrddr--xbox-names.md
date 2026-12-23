---
repo: "shrddr/xbox_names"
name: "xbox_names"
description: "Functions and globals named so your clanker finds things faster"
readmeQualityOk: true
url: "https://github.com/shrddr/xbox_names"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [54, 27]
stars: 5
forks: 1
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-04T15:23:26Z"
lastCommitAt: "2026-12-23T10:45:18Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 54
maintainers: ["shrddr", "razor950"]
openGraphImageUrl: "https://opengraph.githubassets.com/0d3bd7b40e15b8106beaaeddb2744da8dbf8307bec0ff89f7a7a3d42a44ed8db/shrddr/xbox_names"
---

`e95020b2fa4a721db3df59fdecf75621730ac559d8835252f6c3b658d5a08993`

## Progress

**30,816 / 436,336 functions named (7.06%)**, covering **9.90%** of function bytes.

🟢 29,334 fully named · 🟡 1,482 partially named · ⚪ 405,520 unnamed

| Class | Functions |
| --- | --- |
| `ScriptNative` | 4232 |
| `ScriptCommand` | 4068 |
| `RenderSharedBindings` | 421 |
| `CPedECS` | 258 |
| `GlobalECS` | 249 |
| `GpuTextureStreaming` | 243 |
| `GpuGraphicsContext` | 241 |
| `RenderDevice` | 231 |
| `CVehicleECS` | 161 |
| `WorldSysStep` | 132 |
| `RenderWater` | 119 |
| `RtBvh` | 116 |
| `TexStream` | 111 |
| `RenderDrawable` | 105 |
| `RenderPostfx` | 105 |

## File format

Use one row per RVA in `names.tsv`, with the header `rva` and `name` separated by a tab.

RVAs are `0x{address - base:016x}`, for example, `0x140001234` with an image base of `0x140000000` is submitted as `0x0000000000001234`.

## Naming conventions

Apply renames in your analysis database before exporting. A partial name is useful when it identifies a class, operation, or component. Keep unresolved identifiers in the name until you know what they mean.
