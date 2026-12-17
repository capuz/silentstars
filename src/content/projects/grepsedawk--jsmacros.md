---
repo: "grepsedawk/JSMacros"
name: "JSMacros"
description: "Script the Minecraft client in JavaScript, Ruby or Python. A maintained Fabric fork of JsMacros."
readmeQualityOk: true
url: "https://github.com/grepsedawk/JSMacros"
homepage: "https://jsmacros.com/"
language: "Java"
languages: ["Java"]
languagePcts: [93]
topics: ["fabric-mod", "graaljs", "macros", "minecraft", "scripting"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 31
recentReleases: 6
createdAt: "2026-04-27T05:12:35Z"
lastCommitAt: "2026-12-17T11:27:12Z"
lastReleaseAt: "2026-12-14T11:01:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["grepsedawk"]
openGraphImageUrl: "https://opengraph.githubassets.com/66fc808b7e5db5ab06b6662e9d05d475c592bee30020de8837aa44c08f9929e3/grepsedawk/JSMacros"
fundingLinks: ["KO_FI:https://ko-fi.com/wagyourtail", "PATREON:https://patreon.com/wagyourtail"]
---

Script the Minecraft client in JavaScript, Ruby, Python, or Rust.

---

JsMacros 26+ is a Fabric mod that runs scripts inside your Minecraft client. Scripts react to game events (chat messages, ticks, keybinds, packets), read the player and the world, draw on the HUD and in the world, and send chat or commands. The original [JsMacros](https://github.com/wagyourtail/JsMacros) is no longer actively maintained, so this fork carries it forward on current Minecraft versions.

## Getting started

1. Install [Fabric Loader](https://fabricmc.net/use/) for your Minecraft version.
2. Grab `jsmacros-<version>-fabric.jar` from [Modrinth](https://modrinth.com/mod/jsmacros-reloaded) or [GitHub releases](https://github.com/grepsedawk/JSMacros/releases) and drop it into your `mods` folder. The same jar works on Minecraft 26.1, 26.1.1, 26.1.2, 26.2, 26.3, and 26.4. Remove the old JsMacros jar first.

   Fabric Loader needs to be at least 0.19.3 on 26.1 and 26.2, 0.19.5 on 26.3, and 0.20.1 on 26.4.

3. Launch the game and press `K` to open the JsMacros hub.
4. Create a script and bind it to a key or an event.
