---
repo: "riyukuro/MS2Godot"
name: "MS2Godot"
description: "Godot 4 / C# client for MapleStory 2 private servers. Bring your own game data; parity target is the restored MS2Recomp client."
readmeQualityOk: true
url: "https://github.com/riyukuro/MS2Godot"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 8
forks: 0
openIssues: 15
closedIssues: 80
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-11-16T21:44:54Z"
lastCommitAt: "2026-12-09T16:20:37Z"
lastReleaseAt: "2026-12-09T16:37:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 57
maintainers: ["riyukuro"]
openGraphImageUrl: "https://opengraph.githubassets.com/66cf7d8aa4f8d6bed81ed33ecc0743b02b936351e188ff67e557beea4b33c841/riyukuro/MS2Godot"
---

# MS2Godot

A MapleStory 2 client written in Godot 4 (C#). The parity target is the restored original client. It plays online
against a Maple2-based server: you log in, pick or create a character, and play in the field.

The project ships no game data. You bring your own MapleStory 2 client; MS2Godot reads its `.m2d` packs at
run time.

## Progress

The picture is MS2Godot's progress by feature: the client's player-facing features (character creation, combat, the
inventory, quests, party, housing and so on), grouped by area. Each tile is one feature, and its area is the feature's
share of the client's code. Every UI movie the client loads and every opcode it sends and receives belongs to exactly
one feature.

- *Playable* (green): checked by playing it against a server, or by a scripted live run, with the MS2Godot commit,
  test or screenshot that shows it.
- *Working, partial* (orange): the same kind of evidence, with parts still open or missing.
- *Started* (blue): no such run yet, but MS2Godot has a UI movie, an opcode or a cited client source file of the
  feature.
- *Not started* (dark): none of those.
