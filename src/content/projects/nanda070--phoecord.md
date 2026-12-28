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
stars: 101
forks: 27
openIssues: 8
closedIssues: 167
watchers: 3
contributors: 22
recentReleases: 10
createdAt: "2026-11-23T00:01:02Z"
lastCommitAt: "2026-12-28T13:23:45Z"
lastReleaseAt: "2026-12-08T22:16:57Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 99
undervaluedScore: 41
maintainers: ["Nanda070", "geetcr4ck"]
openGraphImageUrl: "https://opengraph.githubassets.com/77bcbe479e9e48cfb02c8c26a5698309c0567904458115d9a27f0fa1321c13f9/Nanda070/phoecord"
---

Vencord-style plugins for it, in Rust.

---

## Highlights

- **195 plugins** with Vencord's names: MessageLogger (deleted messages stay under a red tint with the edit history), FakeNitro, PermissionsViewer, ImageZoom, PinDMs, SpotifyControls, QuestMaster and more.
- **Import from Vencord**: your plugin settings carry over 1:1 (`phoecord import-vencord`), Vencord themes convert with `phoecord theme import`.
- **Plugin list export/import**: the Plugins page and `phoecord plugins export <file>` / `phoecord plugins import <file>` save which plugins are on and their settings to a `phoecord-plugins.toml` and read one back (never tokens, proxy or paths; asks before applying).
- **Themes** that cover the whole Phoenix window (a theme can also style Discord's own panels with CSS rules, [`docs/element-rules.md`](https://github.com/Nanda070/phoecord/blob/HEAD/docs/element-rules.md)), themes from a link, Quick CSS, icon packs and animated backgrounds (Windows), plus PhoeCord's own settings pages inside the client.
- **Network plugins through a local proxy** on Windows, Linux and macOS: they keep working after client updates.
