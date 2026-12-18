---
repo: "tranarchy/menthol"
name: "menthol"
description: "Minecraft utility mod for anarchy servers (26.4.x)"
readmeQualityOk: true
url: "https://github.com/tranarchy/menthol"
language: "Java"
languages: ["Java"]
languagePcts: [100]
topics: ["2b2t", "2b2t-utility-mod", "fabric", "minecraft", "utility-mod", "anarchy-minecraft-servers", "2b2torg", "minecraft-client"]
stars: 44
forks: 6
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-11-15T11:15:57Z"
lastCommitAt: "2026-12-18T09:54:33Z"
lastReleaseAt: "2025-06-24T12:57:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 41
maintainers: ["tranarchy"]
openGraphImageUrl: "https://opengraph.githubassets.com/45f662ac87d33fef2ee2a6a6ae9c22ae07c2ebcb76cae569d11dda51f7b252ed/tranarchy/menthol"
---

## About

Not a fork! menthol is a utility mod with its own click GUI, event system, command system and plenty of modules

menthol only uses Blaze3D for rendering making it compatible with both the OpenGL and Vulkan backend

menthol doesn't depend on the Fabric API nor any other mod

## Preview

## Usage

Download the jar file from the [releases](https://github.com/tranarchy/menthol/releases) section or build the project from source yourself

Then simply just move the jar file to your Minecraft mods folder

Since menthol is a Fabric mod you will also need the [Fabric Loader](https://fabricmc.net/)

## Building

Linux, macOS and *BSD
```
./gradlew build
```

Windows
```
.\gradlew.bat build
```

You will find the built jar in `build/libs`

## GUI

The default keybind for the click GUI is **Right Shift**

You can change the keybind from the click GUI itself or via this command `.set gui key <key>`

## Other versions

menthol is currently made for version **26.4.x**

If you want to use menthol on a server that runs on another version you can use the [ViaFabricPlus](https://modrinth.com/mod/viafabricplus) mod
