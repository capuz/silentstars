---
repo: "djeada/blender-mcp-server"
name: "blender-mcp-server"
description: "An MCP server that lets an AI assistant work in your own Blender. It models, sculpts, textures, rigs, animates, lights and renders through typed tools, 59 reviewed recipes for the hard parts, and offline guides that plan the work."
readmeQualityOk: true
url: "https://github.com/djeada/blender-mcp-server"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 45
forks: 7
openIssues: 5
closedIssues: 87
watchers: 1
contributors: 2
recentReleases: 2
createdAt: "2026-02-27T22:16:01Z"
lastCommitAt: "2026-12-22T20:23:43Z"
lastReleaseAt: "2026-12-14T21:35:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 38
maintainers: ["djeada"]
openGraphImageUrl: "https://opengraph.githubassets.com/bea8612eaa3b24b973d27aa5db570e40c98cafe0c118eb0577ec4a686439d38e/djeada/blender-mcp-server"
---

# Blender MCP Server

An MCP server that lets an AI assistant work in your own Blender. It models, sculpts, textures, rigs, animates, lights and renders through typed tools, 83 reviewed recipes for the hard parts, and offline guides that plan the work.

> *"Make me an RPG pack: a knight, a raider and a mage with weapons, attack and death animations, and a dungeon for them to fight in."*

Build the pack yourself with one command, two to four minutes on a fast desktop. Every character comes out as an animated `.glb`, a sprite sheet, a portrait and a `.blend`:

```sh
python scripts/rpg_pack.py build/rpg-pack
godot --path build/rpg-pack/game
```

Change the guild's paint, and only the assets that use it are built again. [How the pack works](https://github.com/djeada/blender-mcp-server/blob/HEAD/docs/pipelines.md#example-an-rpg-pack).

## Whole scenes too

> *"Build a wet city street at night with lit shopfronts and low fog. Put a person on the pavement, have them walk toward the camera and look around, and track back with them."*
