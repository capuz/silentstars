---
repo: "hopper-rust/hopper"
name: "hopper"
description: "Rule-based helper for porting Fabric and NeoForge client mods to Horizon and Sunrise native mods. Not an official Horizon or Sunrise project."
readmeQualityOk: true
url: "https://github.com/hopper-rust/hopper"
homepage: "https://usehopper.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [72]
topics: ["fabric", "horizon", "minecraft", "modding", "porting", "rust", "neoforge", "sunrise"]
stars: 9
forks: 3
openIssues: 11
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-11-24T17:12:14Z"
lastCommitAt: "2026-12-27T18:25:47Z"
lastReleaseAt: "2026-12-16T11:11:18Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 84
undervaluedScore: 53
maintainers: ["selfmonoraque5", "kwent-theking"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef4066788f9031a06c6f0e60f621398395d6cefac62d778e728dd7723e0d44d4/hopper-rust/hopper"
---

Hopper helps port Fabric and NeoForge client mods (Java, Kotlin) to <a href="https://github.com/horizon-rust/horizon">Horizon</a> and <a href="https://playsunrise.net">Sunrise</a> native mods (Rust).<br>
  Paste a Modrinth link: Hopper checks the license, says how much of the mod it knows,<br>
  and writes a Rust starter project with the hooks in place and TODOs for the rest.

  A few library entries, to give the idea:

| Fabric or NeoForge | Horizon |
| --- | --- |
| `HudRenderCallback.EVENT` | `render_gui_post` hook |
| `ClientTickEvents.END_CLIENT_TICK` | `client_tick_post` hook |
| `ClientTickEvent.Post` (NeoForge) | `client_tick_post` hook |
| `KeyBindingHelper.registerKeyBinding` | `register_key_mapping` |
| `DrawContext.fill` | `draw.fill` |
| drawing your own body in first person | no Horizon API yet |

  Hopper checked all <b>17,007</b> Fabric and NeoForge mods for Minecraft 26.x that run on the client:<br>
