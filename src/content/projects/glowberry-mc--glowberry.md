---
repo: "glowberry-mc/glowberry"
name: "glowberry"
description: "A Minecraft Java Edition server in Rust, built for low RAM and ready for ported mods"
readmeQualityOk: true
url: "https://github.com/glowberry-mc/glowberry"
homepage: "https://glowberry.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 6
forks: 0
openIssues: 79
closedIssues: 102
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-13T01:47:54Z"
lastCommitAt: "2026-12-26T09:31:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 51
maintainers: ["tommyothen"]
openGraphImageUrl: "https://opengraph.githubassets.com/964f603dd2df83acb47b938dfca043d5ffd10a416c72d6c2e05ca3571252a3ce/glowberry-mc/glowberry"
---

# 

A Minecraft Java Edition 26.4 server written in Rust, built for low RAM and vanilla parity. It reads and writes vanilla 26.4 worlds directly, so you can move a world between Glowberry and vanilla.

- **Low RAM.** About 6 MiB idle and 12 MiB with one player on a flat world, compared to vanilla's 651 MiB and 880 MiB. It accepts players in under a tenth of a second, where vanilla takes about 10 seconds.
- **Vanilla parity.** Lighting, terrain, structures, mobs, fluids, redstone and world saves are checked against black-box probes running Mojang's own server, comparing wire bytes, block states, light values and generated chunks.
- **Fabric mods, unmodified.** Three server-side Fabric mods already run together on Glowberry, adding about 12 MiB. See the [Fabric host](https://github.com/glowberry-mc/glowberry/blob/HEAD/docs/fabric-host.md) for what works and its limits.
- **Rust mods and plugins.** Trusted Rust crates in `mods/` compile straight into the server binary, and sandboxed WebAssembly plugins reload while the server runs.
