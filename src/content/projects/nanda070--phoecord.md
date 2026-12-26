---
repo: "Nanda070/phoecord"
name: "phoecord"
description: "Best next-generation native mod loader for Discord"
readmeQualityOk: true
url: "https://github.com/Nanda070/phoecord"
homepage: "https://phoecord.dev/"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
topics: ["client-mod", "discord", "gpui", "mitm-proxy", "rust", "vencord", "discord-client-mod", "discord-mod", "reverse-engineering"]
stars: 92
forks: 25
openIssues: 5
closedIssues: 133
watchers: 3
contributors: 20
recentReleases: 10
createdAt: "2026-11-23T00:01:02Z"
lastCommitAt: "2026-12-26T20:48:05Z"
lastReleaseAt: "2026-12-08T22:16:57Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["Nanda070", "geetcr4ck", "ibryew"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b0dd6d7dc01cf8da073a5042ad9004e4aa36ac454966c4eb25d51a71c74e2f7/Nanda070/phoecord"
---

Vencord-style plugins for it, in Rust.

---

## Highlights

- **194 plugins** with Vencord's names: MessageLogger (deleted messages stay under a red tint with the edit history), FakeNitro, PermissionsViewer, ImageZoom, PinDMs, SpotifyControls, QuestMaster and more.
- **Import from Vencord**: your plugin settings carry over 1:1 (`phoecord import-vencord`), Vencord themes convert with `phoecord theme import`.
- **Plugin list export/import**: the Plugins page and `phoecord plugins export <file>` / `phoecord plugins import <file>` save which plugins are on and their settings to a `phoecord-plugins.toml` and read one back (never tokens, proxy or paths; asks before applying).
- **Themes** that cover the whole Phoenix window (a theme can also style Discord's own panels with CSS rules, [`docs/element-rules.md`](https://github.com/Nanda070/phoecord/blob/HEAD/docs/element-rules.md)), themes from a link, Quick CSS, icon packs and animated backgrounds (Windows), plus PhoeCord's own settings pages inside the client.
- **Network plugins through a local proxy** on Windows, Linux and macOS: they keep working after client updates.
