---
repo: "Monster-Train-2-Modding-Group/Trainworks-Reloaded"
name: "Trainworks-Reloaded"
description: "Modding Framework for Monster Train 2"
readmeQualityOk: true
url: "https://github.com/Monster-Train-2-Modding-Group/Trainworks-Reloaded"
language: "C#"
languages: ["C#"]
languagePcts: [99]
stars: 5
forks: 6
openIssues: 15
closedIssues: 53
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-02-20T04:13:09Z"
lastCommitAt: "2026-12-17T11:24:10Z"
lastReleaseAt: "2025-04-06T03:24:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 92
maintainers: ["TricksterGuy", "amaurylepicard-neovision"]
openGraphImageUrl: "https://opengraph.githubassets.com/1311138fa2e4266e0d7d5c9c27ce5a36a92455dd68e62014655ad0a76de7e41e/Monster-Train-2-Modding-Group/Trainworks-Reloaded"
---

# Trainworks-Reloaded

Core modding framework for Monster Train 2. Provides a schema-validated declarative JSON game data loader, runtime asset injection, localization, and framework for creating custom clans, cards, characters, relics, status effects, and keywords.

## How to Install

Note: Trainworks Reloaded is built as a BepInEx 5 mod. Install version 5, not 6. This mod is usually installed automatically with a mod manager, if installing manually follow these steps.

1. [Install BepInEx into Monster Train 2](https://docs.bepinex.dev/articles/user_guide/installation/index.html)
2. Install our latest plugin and unzip it into the BepInEx plugins folder.
3. Install other mods similarly.

## How to Build

In order to build the project you will need access to the nuget package registry, run the following with your GITHUB_TOKEN.

`dotnet nuget add source --username $GITHUB_USERNAME --password $GITHUB_TOKEN --name monster-train-packages "https://nuget.pkg.github.com/Monster-Train-2-Modding-Group/index.json"`

From there it is buildable as regular C# project through Visual Studio.
