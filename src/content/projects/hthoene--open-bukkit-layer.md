---
repo: "hthoene/open-bukkit-layer"
name: "open-bukkit-layer"
description: "Run Paper and Spigot plugins on any Minecraft Java server through a stable C interface, with bindings for Rust, Go, C#, Java, Python and TypeScript (GPL-3.0)"
readmeQualityOk: true
url: "https://github.com/hthoene/open-bukkit-layer"
language: "Java"
languages: ["Java"]
languagePcts: [82]
stars: 11
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-27T08:10:37Z"
lastCommitAt: "2026-12-18T05:42:42Z"
lastReleaseAt: "2026-11-30T21:37:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 60
undervaluedScore: 44
maintainers: ["plainboard-agent"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b8aca976bf92a80bcc1910a4fb36b2471082a5efbeeeed9c4803274e47d25a8/hthoene/open-bukkit-layer"
---

# Open Bukkit Layer

**Run Paper and Spigot plugins on any Minecraft Java server through a stable C interface.** The
Open Bukkit Layer implements the Bukkit, Spigot and Paper API on top of a plain C plugin
interface. A server that offers this interface loads the layer as a native library, and the
layer runs the plugin jars as they are, inside the server process, in a Java virtual machine it
starts there. No Paper server runs alongside it.

Not affiliated with Mojang, Microsoft or the Bukkit project. "Bukkit" only describes the plugin
API the layer is compatible with.

> **Beta.** Not every plugin runs yet. Back up your server and report problems in the
> [issues](https://github.com/hthoene/open-bukkit-layer/issues).

## Use it

1. Run a server that hosts the layer (see [Servers that host it](#servers-that-host-it)).
2. Put your Paper or Spigot plugin jars into the server's `plugins/` folder.
3. Start the server.

The layer lives in `plugins/openbukkit/` (settings in `plugins/openbukkit/config.toml`). It needs
a Java runtime of the release `java` in `package/plugin.toml` names, or newer; hosts can install
one by themselves. Without plugin jars there is no Java and no extra cost.
