---
repo: "AvinadavCoh/minecraft-language-mod"
name: "minecraft-language-mod"
description: "Minecraft 1.21.11 Fabric mod: name every new item in the language you're learning (voice or chat), with spaced-repetition dictionary. Romanian, Spanish, Russian, Hebrew."
readmeQualityOk: true
url: "https://github.com/AvinadavCoh/minecraft-language-mod"
language: "Java"
languages: ["Java"]
languagePcts: [98]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-10-26T21:51:22Z"
lastCommitAt: "2026-12-25T10:57:36Z"
lastReleaseAt: "2026-12-25T10:57:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 68
undervaluedScore: 30
maintainers: ["AvinadavCoh"]
openGraphImageUrl: "https://opengraph.githubassets.com/6b5d3df4fe86a09dffe0305395a8efad32c025e6522befd0f764a53505f662f5/AvinadavCoh/minecraft-language-mod"
---

# Say It Or Lose It (Minecraft 1.21.11, Fabric)

Learn a language while you play. Every time a new item lands in your inventory, a popup shows
the item and its name in the language you're learning. Say it out loud (or type it) before the
timer runs out, or you take damage (and, if you want it harder, lose the item).

Inspired by Fawcette's "name every item in another language" challenge videos.

## Features

- **Popup** with the item icon, the word to read, and a draining time bar. Wrong tries colour
  each letter green or red so you see which part you got right.
- **Voice answers**: speech-to-text runs on your own PC with [whisper.cpp](https://github.com/ggml-org/whisper.cpp)
  (nothing is sent online). Open mic by default, or push-to-talk.
  Optional **GPU** mode: about 0.2 s per answer instead of about 4.5 s on the CPU.
- **Typed answers**: while a word is asked, a normal chat line is your answer (others don't see it).
- **Your dictionary** (press **J**): every word you've met, what you know, what needs repeating.
  Words come back as reviews on a spaced schedule (5 min, 20 min, 1 h, 3 h, 10 h of play time);
  missed words come back first.
