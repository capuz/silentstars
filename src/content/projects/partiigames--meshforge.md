---
repo: "PartiiGames/meshforge"
name: "meshforge"
description: "Code-first, CPU-only 3D modelling kernel in Rust (native + wasm), built for agents"
readmeQualityOk: true
url: "https://github.com/PartiiGames/meshforge"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-11-27T18:30:21Z"
lastCommitAt: "2026-12-28T11:27:46Z"
lastReleaseAt: "2026-12-28T12:14:40Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 70
undervaluedScore: 47
maintainers: ["Luzzotica"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a0840594efa42f630a26b971f5be117c2165ceb594aba3751184371323d8625/PartiiGames/meshforge"
---

# meshforge

**Modelling, rigging and mesh editing for Rust, the web and AI agents.**

meshforge is a code-first 3D modelling kernel in pure Rust: a half-edge mesh with edit ops (extrude, inset, loop cut, bevel, subdivide, mirror, merge), exact mesh booleans, a modifier stack, UV unwrap and packing, decimation, automatic skin weights and weight transfer, and glTF 2.0 in and out. It runs on the CPU only (no GPU, no C dependencies), so the same code works natively, in a server, or as wasm in a browser tab. You drive it with small JSON commands ("create a cube", "bevel the sharp edges 0.05", "subtract this cylinder", "export a .glb"), from Rust, JavaScript or the `meshforge` command line, and every command answers with JSON that says what changed, or exactly what was wrong and how to fix it. It was built so that AI agents can make game assets on their own, and it is just as usable by people.

*Rendered by `meshforge preview` from [docs/img/hero.json](https://github.com/PartiiGames/meshforge/blob/HEAD/docs/img/hero.json): a chair (loop cuts, extrusions, bevel), a sword (extrude, scale, join) and a bracket (bevel, then two exact boolean differences).*
