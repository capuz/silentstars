---
repo: "jinzejia114514/worldbox-mc_bridge"
name: "worldbox-mc_bridge"
description: "a mod(or 2?) connect worldbox with minecraft"
originalDescription: "a mod(or 2?) connect worldbox with minecraft"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/jinzejia114514/worldbox-mc_bridge"
language: "C#"
languages: ["C#"]
languagePcts: [93]
stars: 43
forks: 5
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-08T03:55:37Z"
lastCommitAt: "2026-12-26T10:27:54Z"
lastReleaseAt: "2026-12-22T07:37:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 33
maintainers: ["jinzejia114514", "MX864", "fenglingbaba"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc4baddcdf7ae731a6bb7c0f08918c1fd5f00a3e9b7c3fa1c82da9e085711651/jinzejia114514/worldbox-mc_bridge"
---

# WorldBox × Minecraft Bridge

Play Minecraft inside WorldBox.

After the first-time installation, start WorldBox and load a map, and you can connect to the local server. Java Edition 1.21.1 connects to `127.0.0.1:25565`, and Bedrock Edition 1.21.113.01 (protocol 844) connects to `127.0.0.1:19132`. Each edition uses its own server, and the terrain for both comes from WorldBox.

## Requirements

- WorldBox (with NeoModLoader)
- The Java server requires Windows x64, 64-bit JDK 21, and Python 3.9+. The install script downloads NeoForge 21.1.216, the Minecraft server, and dependencies, and automatically tries a China mirror if a download fails. You don't need to install the server separately in the launcher.
- Minecraft Java Edition 1.21.1 (TCP 25565), or Minecraft Bedrock Edition 1.21.113.01 / protocol 844 (UDP 19132)
- Optionally, the Java client can install the Fabric view plugin from the same repository (`Fabric/`, requires Fabric API). If it isn't installed, the client automatically falls back to vanilla entity mapping.
- The Java server listens only on localhost by default and uses offline mode. Local players have OP permissions, so do not expose the port to the public internet.
