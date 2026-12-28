---
repo: "jakeOmega/Vic3TimelineExtended"
name: "Vic3TimelineExtended"
description: "Mod for Victoria 3 extending timeline"
readmeQualityOk: true
url: "https://github.com/jakeOmega/Vic3TimelineExtended"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 27
closedIssues: 700
watchers: 1
contributors: 3
recentReleases: 5
createdAt: "2024-03-26T00:46:11Z"
lastCommitAt: "2026-12-28T07:53:58Z"
lastReleaseAt: "2026-10-11T01:23:37Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 83
maintainers: ["claude", "jakeOmega"]
openGraphImageUrl: "https://opengraph.githubassets.com/43516d04c85086858a9d316d783f2679b53ce5214e61a42db4421ec8a98e34d8/jakeOmega/Vic3TimelineExtended"
---

# Vic3TimelineExtended

A large content mod for **Victoria 3** (Paradox Clausewitz engine) that extends the timeline well past the vanilla 1936 endpoint and adds a layered set of new gameplay systems on top — banking cycles, climate change, decolonization, nuclear weapons, a UN, a space race, cultural / cyber soft power, social-movement journal entries, treaty articles with entity selection, wonder buildings, a market-driven construction economy, and more. New eras run from 1919 (era 6) through "far future" (era 12), each with their own technologies, laws, buildings, production methods, ideologies, and events.

The repo is both a Paradox-script content mod *and* a Python toolchain that parses the mod (and vanilla) into a queryable HTTP service, regenerates derived files on save, and validates the script against engine constraints. Most of the systems below are layered — they share scripted-effect helpers, on-action wiring, and a common dynamic-modifier pattern documented in `docs/guides/scripting_best_practices.md` and `docs/systems/mod_systems/dynamic_modifier_pattern.md`.
