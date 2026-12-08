---
repo: "UltiKits/UltiTools-Reborn"
name: "UltiTools-Reborn"
description: "A library for Minecraft server plugin development."
readmeQualityOk: true
url: "https://github.com/UltiKits/UltiTools-Reborn"
homepage: "https://dev.ultikits.com"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["bukkit", "bukkit-plugin", "library", "minecraft", "minecraft-plugin", "spigot", "spigot-plugin", "spigot-plugin-api"]
stars: 15
forks: 4
openIssues: 70
closedIssues: 610
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2022-11-15T12:54:17Z"
lastCommitAt: "2026-12-08T13:46:17Z"
lastReleaseAt: "2024-07-02T14:26:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 74
maintainers: ["wisdommen"]
openGraphImageUrl: "https://opengraph.githubassets.com/2aee2587724a469f72ab6093a6c094914d0d883293fb06f5859f4ae240d31fd1/UltiKits/UltiTools-Reborn"
discussionCount: 1
---

## Why UltiTools?

Declare commands, data, and services instead of wiring them by hand.

| You want to… | Plain Paper | With UltiTools | Module | Plugin |
| --- | --- | --- | :---: | :---: |
| Add a command | Build a Brigadier tree and wire checks | [`@CmdMapping`](https://dev.ultikits.com/guide/essentials/cmd-executor) methods become typed subcommands | ✓ | ✓¹ |
| Store data | Write JDBC or file I/O | One [`@Table` model](https://dev.ultikits.com/guide/essentials/data-storage) and fluent query API for MySQL, SQLite, and JSON² | ✓ | ✓ |
| Commit writes together | Manage commits and rollbacks | [`@Transactional`](https://dev.ultikits.com/guide/advanced/transactions) on all three backends³ | ✓ | ✓ |
| Load typed settings | Read YAML keys and validate values | [`@ConfigEntry` fields](https://dev.ultikits.com/guide/advanced/config-validation) generate commented YAML and validate settings⁴ | ✓ | — |
| Catch declaration mistakes at startup | Write startup checks | Report [invalid command mappings](https://dev.ultikits.com/guide/essentials/cmd-executor#rejected-formats), settings, or module API levels at load time | ✓ | ◐⁵ |
