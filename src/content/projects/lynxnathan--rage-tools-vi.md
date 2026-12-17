---
repo: "lynxnathan/rage-tools-vi"
name: "rage-tools-vi"
description: "RPF9 extraction and analysis toolkit"
readmeQualityOk: true
url: "https://github.com/lynxnathan/rage-tools-vi"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [54, 34]
stars: 32
forks: 6
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-21T00:36:06Z"
lastCommitAt: "2026-12-17T05:26:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 30
maintainers: ["lynxnathan"]
openGraphImageUrl: "https://opengraph.githubassets.com/142f7ba04df0e0dc15c155ebb139193e4cdb7be8c8ee0501a68f24d4842907f5/lynxnathan/rage-tools-vi"
---

# Rage Tools VI

A workbench for looking at — and editing — the contents of GTA VI: models, textures, tint palettes,
skeletons, animations. It reads the game's own archives and containers, draws them, and writes changes
back into the game's files.

Not a mod loader and not a game. The output is somebody's creation: a recoloured garment, a dressed
character, an animation to copy — and the tool's job is to show it honestly and save it verifiably.

## What works today

- **Archives.** RPF9 indexing, stream carving, and resource assembly, with every stream verified by
  re-inflation. Covers the whole corpus installed here (161 GB, 22 archives).
- **Models.** Drawable dictionaries → models → geometries → mesh blobs and meshlet triangles: positions,
  UVs, normals and skin streams, for world props and characters.
- **Materials and textures.** A drawable's shader group, its parameters and texture slots; the 64-bit
  keys those slots bind; the `RDS5` texture stores (`zlib` chunks, both console swizzles) and the block
  formats (BC1/3/4/5/6/7).
- **Clothing colour.** Ped garments don't store a colour: the albedo is a **tint mask**, and the colour
  comes from a palette row.
