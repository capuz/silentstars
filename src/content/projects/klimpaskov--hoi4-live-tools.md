---
repo: "klimPaskov/HOI4-Live-Tools"
name: "HOI4-Live-Tools"
description: "Free MCP server that lets AI agents test Hearts of Iron IV mods and play the game live: a native runtime for macOS and Linux, a screen-reading server for Windows"
readmeQualityOk: true
url: "https://github.com/klimPaskov/HOI4-Live-Tools"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [64, 33]
topics: ["hearts-of-iron-iv", "hoi4", "mcp", "mcp-server", "modding"]
stars: 9
forks: 2
openIssues: 5
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-10-11T06:28:31Z"
lastCommitAt: "2026-12-15T17:02:13Z"
lastReleaseAt: "2026-12-04T18:10:35Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 57
maintainers: ["klimPaskov"]
openGraphImageUrl: "https://opengraph.githubassets.com/c90cbaff2dac4f474114265a99e5c71416c25bbea07125fc41c21349e5c10a65/klimPaskov/HOI4-Live-Tools"
---

An <a href="https://modelcontextprotocol.io/">MCP</a> server that lets your coding agent test your <em>Hearts of Iron IV</em> mods and play the game live.

Your agent can test mods without you sitting at the keyboard: it launches the game, loads a save, fires events,
answers pop-ups, runs time forward and reads the error log. It can also play campaigns through the real game
interface, from focuses, research and production to construction, politics, diplomacy, armies, navies and air
forces. In a mod it has never seen, even a total conversion, it learns: it reads what the mod adds, inspects the
mod's own panels, tries a button, sees what changed and keeps what worked as a skill for later games.

It works with Claude Code, Codex, Cursor, OpenCode and any other MCP client whose model uses tools. The agent reads
the running game without pausing it and acts through the same input a player uses, checking every result.
