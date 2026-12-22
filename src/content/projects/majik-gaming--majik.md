---
repo: "Majik-Gaming/majik"
name: "majik"
description: "Open-source Magic: The Gathering rules engine and bot (C# / .NET 10)."
readmeQualityOk: true
url: "https://github.com/Majik-Gaming/majik"
homepage: "https://majik-gaming.github.io/majik/"
language: "C#"
languages: ["C#"]
languagePcts: [99]
topics: ["csharp", "dotnet", "game-engine", "magic-the-gathering", "mtg", "open-source-game", "rules-engine", "godot", "mcts"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-12-15T03:46:51Z"
lastCommitAt: "2026-12-22T20:09:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 78
maintainers: ["bg9m9r"]
openGraphImageUrl: "https://opengraph.githubassets.com/e118c29157d052ea90738face3cb8b27ddaf0b8e0c95e3e88949f720d4a1306c/Majik-Gaming/majik"
discussionCount: 1
---

# Majik engine

Open-source Magic: The Gathering rules engine in C# / .NET 10. UI-agnostic and event-driven.

The only client is the Godot desktop client, [`Majik-Gaming/majik.client`](https://github.com/Majik-Gaming/majik.client). It runs this engine in-process through `Majik.Core.Api.GameFacade` and the `Majik.Core.Api` DTOs, prompts, events and commands.

Legacy, not the current direction:

- The Angular web portal (`majik.portal`) is deprecated and archived. There is no hosted service.
- `Majik.Server` (REST + SignalR) is the old server contract. It is kept building until its future is decided (Majik-Gaming/majik#3565). Do not build new features on it.

## Rules authority

The Magic: The Gathering Comprehensive Rules (**2025-11-14**) are canonical for every gameplay decision. The text is not redistributed here: download it from <https://magic.wizards.com/en/rules> and, optionally, put it at `MagicCompRules 20251114.txt` (gitignored). Code and reviews cite rule numbers (for example `Rule 704.5j`). [`RULES_REFERENCE.md`](https://github.com/Majik-Gaming/majik/blob/HEAD/RULES_REFERENCE.md) indexes the most-touched rules.
